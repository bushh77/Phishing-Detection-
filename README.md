# 🛡️ AI Phishing Detection Website

Real-time phishing detection system using AI-powered URL analysis.

## Features

- Real-time URL analysis
- AI-based threat detection
- Risk scoring system
- Multiple detection indicators:
  - HTTPS validation
  - Suspicious TLD detection
  - IP address detection
  - Subdomain analysis
  - Keyword analysis
  - URL shortener detection
  - Homograph attack detection
  - Brand impersonation detection

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## Build

```bash
npm run build
```

## How It Works

The AI analyzes URLs for multiple phishing indicators:
- Protocol security (HTTPS)
- Domain characteristics
- Suspicious patterns
- Brand impersonation attempts
- Character encoding attacks

Each indicator contributes to a risk score (0-100), with scores above 50 flagged as potential phishing attempts.
