# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Workflow

- New work always goes on a new branch (`feature/...`, `fix/...`, `chore/...`) and lands on `main` via PR. Never commit directly to `main`.
- **No AI attribution, ever.** Do not add `Co-Authored-By: Claude` trailers to commits, "Generated with Claude Code" footers to PR bodies, or any other AI attribution anywhere.

## Project notes

- Static-export Next.js site (`output: 'export'`) deployed to GitHub Pages via GitHub Actions on push to `main`.
- Local builds need the corporate proxy cert: `NODE_EXTRA_CA_CERTS=/etc/ssl/certs/ca-certificates.crt npm run build` (CI is unaffected).
- Blog posts live in `content/blog/*.mdx`; `published: false` frontmatter keeps a post out of the build.
