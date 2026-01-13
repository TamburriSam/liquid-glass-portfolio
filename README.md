# Interactive Portfolio

A personal portfolio website featuring a glassmorphism design and interactive terminal component. Built with modern 2026 web development standards.

## Stack

- **Framework**: Next.js 16.1.1 (App Router)
- **UI Library**: React 19.2.3
- **Component System**: Chakra UI v3
- **Styling**: Tailwind CSS v4 with PostCSS
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Language**: TypeScript 5

## Design Philosophy

This portfolio uses a liquid glass aesthetic with:

- Backdrop blur effects (`backdropFilter: blur(20px)`)
- Semi-transparent surfaces using `whiteAlpha` color tokens
- Animated gradient text
- Smooth transitions on all interactive elements
- 8pt Grid System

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

### Theming

The theme is defined in `src/theme/glassStyles.ts` with standardized tokens:

- `cardLayout`: Consistent padding (`base: 8`) and spacing
- `glassCardStyles`: Base glass effect with `bg: rgba(5, 5, 8, 0.6)` and blur
- `glassGradientStyles`: Gradient variant for accent cards
- `glassSubtleStyles`: Inner card variant with hover states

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

## Features

- **Responsive Layout**: 3-column grid that adapts to screen size
- **Interactive Terminal**: Simulates system traces with Zustand state
- **Skills Visualization**: Progress bars for technical skills
- **Glassmorphism**: Consistent blur and transparency effects
- **Animations**: Smooth transitions using Framer Motion
- **Resume Data**: Centralized in `resume.ts` for easy updates

## Build

```bash
npm run build    # Production build
npm start        # Start server
```
