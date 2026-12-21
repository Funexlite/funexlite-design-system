# @acme/design-system

A zero-dependency, accessible (a11y), token-driven React component library built from scratch with TypeScript, CSS custom properties, Storybook, and Vitest.

## Why This Exists

Across multiple web projects, I kept rebuilding the same core UI primitives—buttons, form inputs, dialogs, and toast notifications—along with the same keyboard and accessibility edge cases. I extracted them into a standalone, tested, themed package with strict CI and coverage gates.

## Features

- **Zero UI library dependencies** — built directly on native HTML, CSS, and DOM APIs (no Radix, Headless UI, or MUI).
- **Accessibility built in** — focus trapping, focus restoration, `Escape`/`Tab` keyboard handling, `aria-busy`, `aria-invalid`, `aria-describedby`, and `aria-live` announcements.
- **CSS token theming** — instant light/dark theme switching via `data-theme="light" | "dark"` on the root element.
- **Storybook documentation** — co-located stories with a global theme switcher and `@storybook/addon-a11y` checks.
- **CI & coverage gates** — GitHub Actions workflow enforcing TypeScript type-checking, Vitest coverage thresholds, library bundling, and Storybook builds.

## Project Structure

```text
acme-design-system/
├── .github/
│   └── workflows/
│       └── ci.yml
├── .storybook/
│   ├── main.ts
│   └── preview.ts
├── src/
│   ├── components/
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.css
│   │   │   ├── Button.stories.tsx
│   │   │   └── Button.test.tsx
│   │   ├── Input/
│   │   │   ├── Input.tsx
│   │   │   ├── Input.css
│   │   │   ├── Input.stories.tsx
│   │   │   └── Input.test.tsx
│   │   ├── Modal/
│   │   │   ├── Modal.tsx
│   │   │   ├── Modal.css
│   │   │   ├── Modal.stories.tsx
│   │   │   └── Modal.test.tsx
│   │   └── Toast/
│   │       ├── ToastProvider.tsx
│   │       ├── Toast.css
│   │       ├── Toast.stories.tsx
│   │       └── Toast.test.tsx
│   ├── theme/
│   │   └── ThemeProvider.tsx
│   ├── tokens/
│   │   └── tokens.css
│   └── index.ts
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── vitest.config.ts