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
- The phone layout uses two rows and three columns, with the playlist spanning the center. Upcoming and Merch are on the left; Contact and The Band are on the right.

### Cloudinary portraits and crop adjustments

Portraits are delivered directly from Cloudinary; original image files are not checked in. In `redesign.css`, the `.rk-poster` variables `--photo-holly`, `--photo-eric`, `--photo-mike`, `--photo-ireland`, and `--photo-ireland-alt` hold each delivery URL. The two Ireland tiles use different crops of the supplied photo.

The source-pixel `c_crop,g_north_west,x_...,y_...,w_...,h_...` settings normalize apparent head size. Adjust x/y to move the crop; adjust w/h together to zoom. Cloudinary then delivers an optimized 640px square with `c_fill,w_640,h_640/q_auto,f_auto`. Originals remain available for later adjustments. Tile-level `--position` can make smaller layout adjustments.

The photos are desaturated and blended with each tile's existing color in CSS. Color blocks remain visible while images load or if loading fails. Link labels stay above the images with their dark gradient.

Mobile keeps Ireland's playlist in the center, with Holly (Upcoming), Eric (Merch), Mike (Contact), and a colored tile reserved for Andrew (The Band). Set `--photo-andrew` when his photo is available. Desktop adds two Ireland crops in the bottom row, with additional Holly and Eric portraits. The center video stays in its existing position; no cutout overlays it.

Keep the previous show, ticket, merch, mailing list, booking, and stage destinations.
