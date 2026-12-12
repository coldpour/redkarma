# Redesign review workflow

The `codex/redesign` branch and its draft pull request are the shared workspace for the redesign. The first preview shows the existing site; design changes follow as commits on this branch.

## Connected hosting

- Designer PR preview: https://deploy-preview-2--redkarma-design-preview.netlify.app/
- Shared redesign branch URL: https://redkarma-design-preview.netlify.app/
- Draft PR: https://github.com/coldpour/redkarma/pull/2
- Netlify project: https://app.netlify.com/projects/redkarma-design-preview
- Netlify deploy branch: `codex/redesign` (called the production branch within this review-only Netlify project).
- Additional branch deploys: None. `main` is excluded from Netlify branch builds.
- Build command: `node scripts/build-netlify.mjs`; publish directory: `dist`.
- Live site: https://redkarma13.com/ remains on GitHub Pages, publishing the root of `main`.

Both the PR-specific Deploy Preview for PR #2 and the shared redesign URL are working. A push to `codex/redesign` was verified to publish both successfully while additional branch deploys remain disabled. Share the PR preview for designer review and use the PR discussion for feedback and approval.

Preview builds and traffic still count toward the Netlify team's usage limits.

## Iteration

Push revisions to `codex/redesign`. After each successful preview build, the same PR preview URL serves the latest revision. Share that URL for ongoing review; use an individual deploy permalink when comparing a fixed revision.

Record feedback in the PR discussion with the page/section, device or viewport, screenshot, and requested change. Review desktop composition, then mobile layout and navigation, then polish. Leave the PR in draft until approved.

## Build locally

Run `node scripts/build-netlify.mjs`. It rebuilds show listings in `dist/` without modifying source HTML. The explicit asset list in this script must be extended when new photos, fonts, pages, or scripts are added.

The Netlify copy sends `X-Robots-Tag: noindex, nofollow` to discourage indexing. This is not access control. Forms, ticket links, and the merch store remain connected to their real destinations.

## Design direction

- Dusty pink paper, a tall high-contrast serif masthead above the grid, and tight black seams.
- Desktop uses a five-column, two-row collage; the four links are in the top row.
- The dusty pink background continues to the footer. The site’s existing display serif (`eras.ttf`, ARB 08 Extreme Roman) is used for headings on the homepage and show archive.
- The phone layout puts all four navigation tiles in a 2×2 grid at the top, with Upcoming at the upper left. The supporting photo tiles sit below in a three-column collage. The masthead stays above both.

### Add the Cloudinary artwork

No reference photos, placeholder photos, or cutouts are checked in. The color blocks display until artwork is available. The design expects one crop per tile and a transparent PNG or WebP for the center cutout.

In `redesign.css`, replace `--portrait: none` with `url("https://res.cloudinary.com/…")`. For each tile rule, replace its commented `--photo` slot with the corresponding Cloudinary delivery URL. Tile names map to the colors in the collage. The sepia slot appears only on phones. Set `--position` on a tile to adjust its crop without changing the layout. Use approved, web-sized images (and a transparent center cutout with no pink rectangle behind it).

Keep the previous show, ticket, merch, mailing list, booking, and stage destinations. The old hero reel is available on demand in The Band section.
