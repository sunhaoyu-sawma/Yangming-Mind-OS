---
schemaVersion: 1
colors:
  page: "oklch(1 0 0)"
  surface: "oklch(0.965 0.006 269)"
  ink: "oklch(0.19 0.025 269)"
  muted: "oklch(0.46 0.035 269)"
  indigo: "oklch(0.37 0.11 269)"
  vermilion: "oklch(0.62 0.18 31)"
  hero: "oklch(0.14 0.03 269)"
  actionHover: "oklch(0.56 0.18 31)"
  borderOnDark: "oklch(0.78 0.03 269)"
  hoverOnDark: "oklch(0.24 0.035 269)"
typography:
  sans: '"Public Sans", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif'
  mono: 'ui-monospace, "SFMono-Regular", Consolas, monospace'
radii:
  control: 8px
  panel: 14px
spacing:
  base: 4px
  contentMeasure: 72ch
---

# Yangming Mind OS Design System

## 1. Overview

**North Star: The Decision Desk.** The interface should feel like a clear work surface after a difficult day: one real situation, a few honest distinctions, and one observable next action. It is restrained, lucid, grounded, bilingual, and contemporary.

The four-stage mark represents Know → Align → Act → Reflect converging on a vermilion action point. It is a project symbol, not a historical character or seal. Avoid imitation calligraphy, parchment, ornate “ancient China” decoration, gold-heavy palettes, mystical imagery, and generic SaaS decoration.

## 2. Colors

Cool white and graphite carry the reading experience. Deep indigo provides structure and focus. Vermilion is reserved for action, current focus, and keyboard focus rings; it must not become a decorative wash. Dark mode uses near-black indigo surfaces with cool-white text.

Text and interactive states should meet WCAG AA contrast. Do not communicate state through color alone.

## 3. Typography

Use Public Sans first for Latin text and Noto Sans SC first for Simplified Chinese when installed, followed by system fallbacks. Headings are compact and balanced; body copy is comfortable, left-aligned, and capped at 72 characters. Use monospace only for code, paths, and commands.

The home hero may use a large editorial scale. Documentation pages must preserve familiar VitePress hierarchy and readable line lengths. Do not use decorative scripts or fake brush lettering.

## 4. Elevation

The system is predominantly flat. Separate regions with spacing, tone, or a one-pixel border before adding shadow. Buttons and documentation panels do not use drop shadows. Focus rings use a three-pixel vermilion outline with a three-pixel offset.

## 5. Components

- **Primary action:** vermilion fill, white text, eight-pixel radius, direct verb-led label.
- **Secondary action:** transparent fill, one-pixel border, eight-pixel radius.
- **Practice path:** one calm surface containing a short sequence; it is not a dashboard card grid.
- **Action point:** a small vermilion square that marks the next observable action.
- **Source note:** visually distinguishes original quotation, modern explanation, and project-authored application.
- **Navigation:** task-first labels in Chinese with a direct English edition route; mobile navigation remains keyboard and screen-reader accessible.

## 6. Do's and Don'ts

**Do:** start from a real problem; keep original sources and modern applications distinct; use synthetic examples in screenshots; preserve bilingual navigation; test desktop, mobile, light, dark, focus, overflow, and reduced-motion behavior.

**Don't:** present project-authored frameworks as historical quotations; romanticize suffering; imply religious, medical, legal, or professional authority; create walls of cards; use excessive pills, gradient text, floating containers, decorative side stripes, or animations that ignore reduced-motion preferences.
