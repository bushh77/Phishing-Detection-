import { useNavigate } from 'react-router-dom';
import './Landing.css';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing">
      {/* Navbar */}
      <nav className="nav">
        <div className="nav-brand">🛡️ PhishGuard AI</div>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <button className="btn-outline" onClick={() => navigate('/login')}>Login</button>
          <button className="btn-primary" onClick={() => navigate('/signup')}>Get Started</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-badge">🤖 Powered by Groq AI (llama-3.3-70b)</div>
        <h1>Detect Phishing URLs<br /><span className="gradient-text">Before They Detect You</span></h1>
        <p className="hero-sub">
          Real-time AI analysis that identifies phishing links, scam websites, and malicious URLs
          in under 2 seconds. Protect yourself and your team.
        </p>
        <div className="hero-actions">
          <button className="btn-hero" onClick={() => navigate('/signup')}>Start for Free →</button>
          <button className="btn-hero-outline" onClick={() => navigate('/login')}>Sign In</button>
        </div>
        <div className="hero-stats">
          <div className="stat"><strong>99.2%</strong><span>Detection Rate</span></div>
          <div className="stat-divider" />
          <div className="stat"><strong>&lt;2s</strong><span>Analysis Time</span></div>
          <div className="stat-divider" />
          <div className="stat"><strong>10+</strong><span>Detection Signals</span></div>
        </div>
      </section>

      {/* Features */}
      <section className="features" id="features">
        <h2>Why PhishGuard AI?</h2>
        <div className="features-grid">
          {[
            { icon: '🤖', title: 'Real AI Analysis', desc: 'Groq-powered LLM analyzes URL context, not just patterns.' },
            { icon: '⚡', title: 'Instant Results', desc: 'Get a verdict in under 2 seconds with confidence scoring.' },
            { icon: '🔍', title: 'Deep Inspection', desc: 'Checks domain age, TLS, brand impersonation, and more.' },
            { icon: '📊', title: 'Risk Scoring', desc: 'Clear 0–100 risk score with detailed breakdown.' },
            { icon: '🌐', title: 'Any URL', desc: 'Works on any URL — emails, messages, social media links.' },
            { icon: '🔒', title: 'Private & Secure', desc: 'No data stored. Your URLs stay yours.' },
          ].map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="how" id="how">
        <h2>How It Works</h2>
        <div className="steps">
          {[
            { n: '1', title: 'Paste the URL', desc: 'Copy any suspicious link and paste it into the analyzer.' },
            { n: '2', title: 'AI Analyzes', desc: 'Our AI checks 10+ signals including domain, keywords, and structure.' },
            { n: '3', title: 'Get Your Verdict', desc: 'Receive a clear SAFE / SUSPICIOUS / DANGEROUS verdict instantly.' },
          ].map((s, i) => (
            <div className="step" key={i}>
              <div className="step-num">{s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Stay safe online. Start free today.</h2>
        <button className="btn-hero" onClick={() => navigate('/signup')}>Create Free Account →</button>
      </section>

      <footer className="footer">
        <p>© 2025 PhishGuard AI · Built with Groq + React</p>
      </footer>
    </div>
  );
}
