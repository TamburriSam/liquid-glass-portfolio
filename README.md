# Interactive Portfolio

A personal portfolio website featuring an interactive terminal component.

## Stack

- **Framework**: Next.js 16.1.1 (App Router)
- **UI Library**: React 19.2.3
- **Component System**: Chakra UI v3
- **Styling**: Tailwind CSS v4 with PostCSS
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Language**: TypeScript 5

## Architecture

### Terminal Section

The terminal is a key interactive feature that simulates system traces. It demonstrates:

- **State Management**: Uses Zustand store (`terminalStore.ts`) to manage log entries
- **Trace System**: Pre-defined trace sequences (`init`, `contact`) that simulate network/OS events
- **Log Categories**: UI (purple), Network (green), System (green) - color-coded for clarity
- **Auto-scroll**: Automatically scrolls to new entries using `scrollIntoView`
- **Command Simulation**: The "sh ./contact" button triggers a contact trace

The terminal traces represent:

- `init`: Application startup sequence (TCP handshake, HTTP request, React hydration)
- `contact`: User interaction flow when clicking contact button


## Getting Started

```bash
npm run dev
```

Open http://localhost:3000 to view the portfolio.

## Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Main portfolio page
├── components/
│   ├── features/          # Main sections
│   │   ├── ProfileSection.tsx
│   │   ├── ProjectSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   └── terminal/
│   │       ├── TerminalSection.tsx
│   │       └── contact-modal.js
│   └── ui/                # Reusable UI components
│       ├── GlassCard.tsx
│       ├── GradientText.tsx
│       ├── Background.tsx
│       └── provider.tsx
├── data/
│   └── resume.ts          # Resume content and configuration
├── store/
│   └── terminalStore.ts   # Zustand terminal state
├── theme/
│   └── glassStyles.ts     # Design tokens
└── types/
    └── resume.ts          # TypeScript interfaces
```

