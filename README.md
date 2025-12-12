# crAIsis care – Trauma-Informed AI Triage System

A trauma-informed AI chat application for survivors of sexual violence, providing safety triage, grounding support, and crisis escalation pathways.

## Features

- **Trauma-Informed Chat Interface**: Empathetic, non-judgmental responses with contextually appropriate placeholder AI
- **Safety Triage Flow**: Multi-step assessment of immediate safety and current needs
- **Crisis Detection**: Automatic escalation to emergency resources when needed
- **Support Options**: Call escalation pathways (live advocate, callback, anonymous guidance)
- **Grounding Exercises**: Coping techniques delivered through conversational interface
- **Mobile-Responsive**: Optimized for crisis situations on any device
- **Frontend-Only Demo**: No backend required - perfect for interactive demonstrations

## Getting Started

### Prerequisites

- Node.js 18+

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment to Vercel

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

Quick steps:
1. Push your code to GitHub
2. Import your repository in Vercel
3. Deploy! (No API keys or environment variables needed - it's frontend-only)

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI Responses**: Mock trauma-informed response system (frontend-only)
- **Deployment**: Vercel

## Architecture

This is a **frontend-only** application designed for high-fidelity interactive demos. All AI responses are generated client-side using a sophisticated mock system that:

- Provides contextually appropriate, trauma-informed responses
- Detects crisis situations and escalates appropriately
- Responds to different user intents (immediate help, information, grounding, etc.)
- Simulates realistic response delays
- Requires no API keys or backend infrastructure

## Important Notes

⚠️ **This is a prototype/demo application for educational purposes.**

- **Frontend-only**: All responses are generated client-side using mock AI
- All conversations are ephemeral (not stored, no backend)
- This is not a replacement for professional crisis support
- Always prioritize immediate safety and professional help
- Perfect for live demos and interactive presentations

## License

MIT

