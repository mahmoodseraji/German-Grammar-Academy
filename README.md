# German Grammar Academy 🇩🇪

A structured German grammar learning application for **A1, A2, and B1**.

The project is being developed incrementally. **A1 is the first release target**; A2 and B1 are part of the product architecture and will be populated after the A1 experience has been tested and approved.

## Project status

**Phase 1 — Application shell implemented**

The initial React + Vite application is in place. It includes:
- Responsive dashboard and navigation.
- A1, A2, and B1 level selector (A2 and B1 are marked as coming soon).
- Six A1 curriculum units and their lesson navigation.
- A lesson-flow preview showing Discover, Understand, Practice, and Review.
- A responsive mobile navigation layout.

The lesson pages are currently structural previews. Full explanations, exercises, answer checking, and saved progress are not implemented yet; they are planned for later phases.

## Product approach

Lessons follow a four-part learning flow:

1. **Discover** — see grammar in a short context and notice the pattern.
2. **Understand** — read a clear explanation and inspect examples or tables.
3. **Practice** — complete focused, varied exercises.
4. **Review** — receive feedback, see explanations, and retry where needed.

The A1 curriculum is guided by the supplied *Grammatik leicht A1* syllabus (six units and 46 topics). Content written for this application will use original explanations, examples, and exercises rather than reproducing textbook pages.

## Documentation

- [Application Manifest](docs/APP_MANIFEST.md) — product scope, interface, curriculum architecture, exercise system, data persistence, quality requirements, and development phases.
- [Technical Architecture](docs/TECHNICAL_ARCHITECTURE.md) — stack, application layers, curriculum model, and extension points.

## Planned levels

| Level | Status |
|---|---|
| A1 | First release; shell available |
| A2 | Coming soon |
| B1 | Coming soon |

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```
