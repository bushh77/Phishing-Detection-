// Local heuristic pre-check
export function analyzeURLLocal(url) {
  const indicators = [];
  let riskScore = 0;

  try {
    const urlObj = new URL(url);

    if (urlObj.protocol !== 'https:') {
      indicators.push({ type: 'warning', message: 'Not using HTTPS encryption' });
      riskScore += 15;
    }

    const suspiciousTLDs = ['.tk', '.ml', '.ga', '.cf', '.gq', '.xyz', '.top', '.click', '.link'];
    if (suspiciousTLDs.some(tld => urlObj.hostname.endsWith(tld))) {
      indicators.push({ type: 'danger', message: 'Suspicious domain extension detected' });
      riskScore += 25;
    }

    if (/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(urlObj.hostname)) {
      indicators.push({ type: 'danger', message: 'Using raw IP address instead of domain' });
      riskScore += 35;
    }

    if (urlObj.hostname.split('.').length > 4) {
      indicators.push({ type: 'warning', message: 'Excessive subdomains detected' });
      riskScore += 20;
    }

    const suspiciousKeywords = ['login', 'verify', 'account', 'secure', 'update', 'confirm', 'banking', 'password', 'signin', 'wallet'];
    const found = suspiciousKeywords.filter(kw => url.toLowerCase().includes(kw));
    if (found.length > 0) {
      indicators.push({ type: 'warning', message: `Suspicious keywords: ${found.join(', ')}` });
      riskScore += found.length * 8;
    }

    const shorteners = ['bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'ow.ly', 'rb.gy', 'is.gd'];
    if (shorteners.some(s => urlObj.hostname.includes(s))) {
      indicators.push({ type: 'warning', message: 'URL shortener hides real destination' });
      riskScore += 20;
    }

    if (/[а-яА-Я]/.test(urlObj.hostname)) {
      indicators.push({ type: 'danger', message: 'Homograph attack — Cyrillic characters in domain' });
      riskScore += 40;
    }

    if (url.includes('@')) {
      indicators.push({ type: 'danger', message: 'URL contains @ — credential theft pattern' });
      riskScore += 40;
    }

    if (urlObj.hostname.length > 40) {
      indicators.push({ type: 'warning', message: 'Unusually long domain name' });
      riskScore += 15;
    }

    const brands = ['paypal', 'amazon', 'microsoft', 'google', 'apple', 'facebook', 'netflix', 'instagram', 'whatsapp', 'bank'];
    brands.forEach(brand => {
      if (
        urlObj.hostname.toLowerCase().includes(brand) &&
        !urlObj.hostname.toLowerCase().endsWith(`${brand}.com`) &&
        !urlObj.hostname.toLowerCase().endsWith(`${brand}.net`)
      ) {
        indicators.push({ type: 'danger', message: `Possible ${brand} brand impersonation` });
        riskScore += 35;
      }
    });

    if (indicators.length === 0) {
      indicators.push({ type: 'info', message: 'HTTPS enabled' });
      indicators.push({ type: 'info', message: 'No suspicious patterns found locally' });
    }

  } catch {
    indicators.push({ type: 'danger', message: 'Invalid or malformed URL' });
    riskScore = 100;
  }

  return { riskScore: Math.min(riskScore, 100), indicators };
}

// Groq AI deep analysis
export async function analyzeURLWithGroq(url) {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;

  const prompt = `You are a cybersecurity expert. Your job is to determine if a URL is a phishing/scam site or a legitimate safe website.

Analyze this URL carefully:
URL: ${url}

Consider these factors:
- Is the domain a well-known legitimate site (google.com, github.com, amazon.com, etc.)?
- Does it impersonate a brand using a fake domain?
- Are there deceptive patterns (typosquatting, lookalike domains, suspicious paths)?
- Does the URL structure look like a real website or a phishing trap?

Be accurate. If it's clearly a real well-known site, say it's SAFE. If it has phishing patterns, say it's DANGEROUS.

Respond ONLY with this exact JSON (no markdown, no extra text):
{
  "isPhishing": true or false,
  "verdict": "SAFE" or "DANGEROUS" or "SUSPICIOUS",
  "riskScore": number 0-100,
  "confidence": number 0-100,
  "summary": "one clear sentence explaining why",
  "indicators": [
    { "type": "danger|warning|info", "message": "specific finding" }
  ]
}`;

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.0,
      max_tokens: 600,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Groq API error ${response.status}: ${err}`);
  }

  const data = await response.json();
  const content = data.choices[0].message.content.trim();
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('Could not parse AI response');

  return JSON.parse(jsonMatch[0]);
}
