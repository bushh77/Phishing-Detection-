import { useState } from 'react';
import { analyzeURLLocal, analyzeURLWithGroq } from '../utils/phishingAI';
import './PhishingDetector.css';

const VERDICT_CONFIG = {
  SAFE:       { icon: '✅', label: 'This URL is Safe',       color: 'safe',       bg: '#e8f5e9' },
  SUSPICIOUS: { icon: '⚠️', label: 'This URL is Suspicious', color: 'suspicious', bg: '#fff8e1' },
  DANGEROUS:  { icon: '🚨', label: 'Phishing Detected!',     color: 'danger',     bg: '#ffebee' },
};

function getVerdict(aiResult, localRisk) {
  if (aiResult?.verdict) return aiResult.verdict;
  if (localRisk >= 60) return 'DANGEROUS';
  if (localRisk >= 30) return 'SUSPICIOUS';
  return 'SAFE';
}

function PhishingDetector() {
  const [url, setUrl] = useState('');
  const [localResult, setLocalResult] = useState(null);
  const [aiResult, setAiResult] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState(null);

  const handleAnalyze = async () => {
    if (!url.trim()) return;
    setLocalResult(null);
    setAiResult(null);
    setAiError(null);
    setAiLoading(true);

    const local = analyzeURLLocal(url);
    setLocalResult(local);

    try {
      const ai = await analyzeURLWithGroq(url);
      setAiResult(ai);
    } catch (err) {
      setAiError(err.message);
    } finally {
      setAiLoading(false);
    }
  };

  const verdict = localResult ? getVerdict(aiResult, localResult.riskScore) : null;
  const config = verdict ? VERDICT_CONFIG[verdict] : null;
  const finalRisk = aiResult
    ? Math.round((aiResult.riskScore * 0.7) + (localResult?.riskScore ?? 0) * 0.3)
    : localResult?.riskScore ?? 0;

  return (
    <div className="detector-container">
      <div className="input-section">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
          placeholder="Paste any URL to check (e.g., https://example.com)"
          className="url-input"
        />
        <button
          onClick={handleAnalyze}
          disabled={aiLoading || !url.trim()}
          className="analyze-btn"
        >
          {aiLoading ? '🔍 Analyzing...' : '🔍 Check URL'}
        </button>
      </div>

      {localResult && config && (
        <div className={`result-card ${config.color}`}>

          {/* Main Verdict Banner */}
          <div className="verdict-banner">
            <span className="verdict-icon">{config.icon}</span>
            <div>
              <div className="verdict-label">{config.label}</div>
              {aiLoading && <div className="verdict-sub">AI analysis in progress...</div>}
              {aiResult?.summary && <div className="verdict-sub">"{aiResult.summary}"</div>}
              {aiResult && <div className="verdict-confidence">AI Confidence: {aiResult.confidence}%</div>}
            </div>
          </div>

          {/* Risk Bar */}
          <div className="risk-score">
            <div className="risk-label">
              Risk Score: <strong>{finalRisk}/100</strong>
              <span className={`risk-tag ${verdict.toLowerCase()}`}>{verdict}</span>
            </div>
            <div className="risk-bar">
              <div className="risk-fill" style={{ width: `${finalRisk}%` }} />
            </div>
            <div className="risk-scale">
              <span>Safe (0)</span><span>Suspicious (30)</span><span>Dangerous (60+)</span>
            </div>
          </div>

          {/* Two column indicators */}
          <div className="two-col">
            <div className="indicators">
              <h3>🔍 Pattern Analysis</h3>
              <ul>
                {localResult.indicators.map((ind, i) => (
                  <li key={i} className={ind.type}>
                    <span>{ind.type === 'danger' ? '🚨' : ind.type === 'warning' ? '⚠️' : 'ℹ️'}</span>
                    {ind.message}
                  </li>
                ))}
              </ul>
            </div>

            <div className="indicators">
              <h3>🤖 AI Deep Analysis</h3>
              {aiLoading && <p className="loading-ai">⏳ Querying Groq AI (llama3-70b)...</p>}
              {aiError && <p className="ai-error">⚠️ AI unavailable: {aiError}</p>}
              {aiResult && (
                <ul>
                  {aiResult.indicators.map((ind, i) => (
                    <li key={i} className={ind.type}>
                      <span>{ind.type === 'danger' ? '🚨' : ind.type === 'warning' ? '⚠️' : 'ℹ️'}</span>
                      {ind.message}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PhishingDetector;
