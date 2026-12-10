# Redesign review workflow

The `codex/redesign` branch and its draft pull request are the shared workspace for the redesign. The first preview shows the existing site; design changes follow as commits on this branch.

## Connected hosting

- Designer preview: https://redkarma-design-preview.netlify.app/
- Draft PR: https://github.com/coldpour/redkarma/pull/2
- Netlify project: https://app.netlify.com/projects/redkarma-design-preview
- Netlify deploy branch: `codex/redesign` (called the production branch within this review-only Netlify project).
- Additional branch deploys: None. `main` is excluded from Netlify branch builds.
- Build command: `node scripts/build-netlify.mjs`; publish directory: `dist`.
- Live site: https://redkarma13.com/ remains on GitHub Pages, publishing the root of `main`.

This is a shared branch preview, not a PR-specific Deploy Preview. Netlify only generates PR-specific previews when the target branch is enabled for deployment. PR #2 targets `main`, which is deliberately excluded from Netlify builds. Use the shared preview URL for designer review and the PR for feedback and approval.

Preview builds and traffic still count toward the Netlify team's usage limits.

## Iteration

Push revisions to `codex/redesign`. After each successful preview build, the same shared preview URL serves the latest revision. Share that URL for ongoing review; use an individual deploy permalink when comparing a fixed revision.

Record feedback in the PR discussion with the page/section, device or viewport, screenshot, and requested change. Review desktop composition, then mobile layout and navigation, then polish. Leave the PR in draft until approved.

## Build locally

Run `node scripts/build-netlify.mjs`. It rebuilds show listings in `dist/` without modifying source HTML. The explicit asset list in this script must be extended when new photos, fonts, pages, or scripts are added.

The Netlify copy sends `X-Robots-Tag: noindex, nofollow` to discourage indexing. This is not access control. Forms, ticket links, and the merch store remain connected to their real destinations.

## Design direction

- Dusty pink background, oversized condensed title, tinted photo collage, and central portrait cutout.
- Desktop photo tiles link to homepage sections: Upcoming, Merch, The Band, Contact.
- Mobile recomposes the opening with four large links in a two-by-two grid and an unobstructed portrait.
- Section links scroll to shareable anchors; past shows and the external shop remain separate destinations.
- Preserve ticket links, mailing-list signup, booking details, and the stage page.

