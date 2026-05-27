# Whistle Landing Page (React + Vite)

A pixel-focused React implementation of the provided Whistle design sections, built with plain CSS and dynamic API content where relevant.

## Tech Stack

- React 18
- Vite 5
- Plain CSS (no UI framework)

## Implemented Sections

- Top offer strip and header with expandable call action
- Hero section with consultation form UI
- Offer/promo and launch ticker band
- Dynamic trust spotlight card (API-driven)
- Results section (before/after cards, API-driven)
- Why Whistle section (API-driven image cards + fixed copy)
- The Whistle Difference section (local SVG and PNG assets)
- Comparison table section
- 4-step treatment section
- Doctor-led split section with provided image asset
- Happy Smilers strip using provided GIF asset
- FAQ accordion interaction
- Footer and sticky CTA row

## Dynamic Data

The app fetches products from Fake Store API and maps them for sections that require dynamic media/content:

- Endpoint: https://fakestoreapi.com/products?limit=8
- Used in:
1. Trust spotlight
2. Results cards
3. Why Whistle cards

Loading and error states are rendered in-section for a stable UX.

## Project Structure

- [src/App.jsx](src/App.jsx): Main page composition, section components, API fetch/mapping
- [src/styles.css](src/styles.css): Full responsive styling and section-level visual rules
- [src/asests](src/asests): Local brand images/SVG/GIF files used for visual parity

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview production build:

```bash
npm run preview
```

## Design Notes

- The page intentionally uses section-scoped layout and typography tuning for parity with the shared references.
- Provided local assets are prioritized over placeholders where available.
- The Happy Smilers area is rendered as a single provided GIF strip to preserve exact visual composition.

## Quality Checklist

- Functional components and hooks
- API lifecycle handling with useEffect/useState
- Visible loading and graceful error states
- Responsive behavior across desktop/tablet/mobile
- No UI component libraries
