# Development Guide

This document highlights the first-stage development setup and structure for the portfolio project.

Overview:
- `src/app` - Next.js app routing and global layout.
- `src/components` - UI components organized by `sections/`, `features/`, and `ui/`.
- `src/data` - Static resume/project data.
- `src/constants` - Shared constants and tokens (created in this stage).
- `src/theme.ts` - Chakra theme extension (created in this stage).

Local dev

Install dependencies:

```bash
npm install
```

Run dev server:

```bash
npm run dev
```

Notes for contributors
- Keep presentation concerns inside components; move logic into hooks under `src/hooks`.
- Use `src/constants` and `src/theme.ts` for shared tokens.
