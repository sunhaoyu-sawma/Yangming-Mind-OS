# Visual Assets

## Identity

The visual system is restrained, lucid, and modern: deep indigo, graphite, cool white, and one vermilion action point. It avoids ornate ancient-China styling, imitation calligraphy, seals, parchment, gold-heavy palettes, and mystical imagery.

The logo represents four stages converging on observable action. It is a geometric project mark, not a Chinese character or historical seal.

## Files

| File | Purpose | Notes |
| --- | --- | --- |
| `logo.svg` | Logo and favicon | Vector, transparent-safe |
| `banner.svg` | README and documentation hero | Exact bilingual typography |
| `social-preview.png` | GitHub Social Preview upload | 1280 × 640 |
| `visual-background.jpg` | Generated background source | 1600 × 640, compressed |
| `workflow.svg` | Know → Align → Act → Reflect diagram | Dark background, light/dark compatible |
| `architecture.svg` | Repository content architecture | Light background |
| `content-preview.svg` | Filled-template preview | Uses a synthetic example |
| `screenshots/docs-home-desktop.jpg` | Real desktop docs-site capture | 1280 × 720, local production preview |
| `screenshots/docs-home-mobile.jpg` | Real mobile docs-site capture | 390-pixel viewport, local production preview |

## Generated background prompt

The project background was generated with the built-in image generation tool using this final direction:

> A restrained contemporary abstract composition in which four precisely arranged matte planes and thin directional lines converge toward one small vermilion square; deep near-black indigo, graphite, cool white; calm negative space for typography; modern museum-installation quality; no text, calligraphy, seals, temples, ornate patterns, gold, parchment, mystical imagery, generic SaaS blobs, or watermark.

Typography, logo, and all diagrams were then composed deterministically as SVG so Chinese and English text remain accurate.

## GitHub setup

`social-preview.png` is currently uploaded in **Repository Settings → General → Social preview**. When the image changes, update both the repository asset and the uploaded Social Preview because GitHub does not read it automatically from the repository tree.

## Safety

Screenshots must use synthetic examples and must not expose private notes, local usernames, email addresses, company names, credentials, or unrelated browser tabs.
