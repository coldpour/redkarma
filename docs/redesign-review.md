# Redesign review workflow

The `codex/redesign` branch and its draft pull request are the shared workspace for the redesign. The first preview shows the existing site; design changes follow as commits on this branch.

## Netlify connection (one-time)

1. Sign in to Netlify and import the GitHub repository `coldpour/redkarma`.
2. Use an existing team and name the project `redkarma-design-preview` if available.
3. Use `codex/redesign` as the project's production branch. This is a review-only Netlify project.
4. Set build command to `node scripts/build-netlify.mjs` and publish directory to `dist`. The branch's `netlify.toml` supplies these settings.
5. Enable Deploy Previews for pull requests against any branch (including this draft PR targeting `main`). If GitHub authorization is needed, grant access only to this repository.
6. Keep the existing `redkarma13.com` domain and DNS on GitHub Pages.
7. Verify the PR's Netlify check succeeds and open its actual preview URL before sharing.

No secrets or paid add-ons are required by this site's build. Check the selected Netlify plan's usage limits before enabling builds.

## Iteration

Push revisions to `codex/redesign`. After each successful preview build, the same PR preview URL serves the latest revision. Share that URL for ongoing review; use an individual deploy permalink when comparing a fixed revision.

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

