# Yangming Mind OS v1.0.0-rc.1

This release candidate turns the repository from an early Obsidian vault into a source-aware, bilingual, maintainable open knowledge system.

## Highlights

- Chinese and English homepages with a clear 3-minute completion path
- Practical action, decision, emotion, workplace, relationship, weekly, 30-day, and annual tools
- Five filled scenario cases
- Clear separation of historical text, modern interpretation, and project-authored application guidance
- VitePress documentation site with local search and GitHub Pages deployment
- Open-source governance, contribution templates, automated quality checks, visual identity, and media kit

## Start here

- Chinese: `00_Start-Here/3分钟快速开始.md`
- English: `07_English-Version/README.md`
- Documentation build: `npm ci && npm run docs:build`

## Fixed

- Removed the Chinese/English homepage role confusion
- Replaced obsolete pre-v1 planning documents with current roadmap and growth materials
- Added navigation and source status where major gaps existed
- Added checks for internal links, metadata, filenames, spelling, Markdown, index freshness, and site build

## Known limitations

- The configured GitHub repository is currently unavailable, so the candidate cannot be pushed, deployed, or published as a live Release until the remote URL or access is restored.
- English coverage does not yet include every Chinese case and long-form practice.

## Next

Collect review feedback, verify more source locations, close English parity gaps, and promote `v1.0.0` only after the release candidate is merged and Pages is live.
