# Shareable portfolio draft — review handoff

## Scope

This branch adds a separate static preview at `public/portfolio-preview/`. It does not replace the current portfolio routes or change a deployed site.

The draft has a portfolio homepage, a Selected Work page, a web resume with expandable job details, a one-page PDF for forwarding, and a four-page detailed PDF. The detailed PDF has clickable links from its overview to each role and back to the overview. PDF navigation works in readers that support internal links; its details do not expand in place. The draft uses marketing and practical systems language from the Darling MarTech v4 North Star as a content reference without copying its site layout or unpublished client examples.

The visual direction treats the site as a working folio: a folder-like opening, project sheets, typography, and small original diagrams. Company names appear in text for context, without a logo grid. The Work page has accessible discipline filters; all project notes remain readable without JavaScript.

## Sources and factual choices

- Career structure and education: owner-selected Dec. 18, 2025 preview at `https://4901b46e.mem-rebuild-pl.pages.dev/resume`, backed by PR #140 and the repo's resume data.
- Last employed role end: owner clarified October 2025. The new resume says `Aug 2023 – Oct 2025` for Graston Technique and has no current employed role.
- Older role dates are shortened where source files disagree. The owner should confirm titles and exact dates before this is published or sent as a final resume.
- No client result figures, live-system counts, testimonials, or unverified revenue/ROI claims were brought into the draft.
- The Dec. 18 preview's Ventures and Lab pages were read for candidate names and work areas. Their numerical outcomes, live-system labels, and claimed deployments were excluded because the underlying proof was not found in this repo.
- Selected Work names Primary Care Indy and 317 BBQ from the Ventures page without reproducing client logos or private materials. Confirm Jacob's exact scope and public-use rights for these items before publishing. Confirm the Graston project wording and right to discuss it as well.
- Independent project descriptions came from the current local CMO Simulator and TapeAtlas READMEs, and from the v4 website's current in-progress status. The projects are labeled accordingly.

## Review before sharing

1. Confirm career titles, dates, degree wording, email, and LinkedIn URL.
2. Confirm the independent projects and descriptions are appropriate to show publicly.
3. Choose whether to include a portrait or project imagery; none is required for this first version.
4. Decide where to publish this personal portfolio. Do not point a business or existing production domain at this draft without a separate release review.
5. Review the site's new Work page for attribution, rights, and accuracy. The project names and work descriptions are candidate public copy, not approved case studies.

## Local preview

From the repository root in PowerShell:

```powershell
python -m http.server 4160 --bind 127.0.0.1 --directory public
```

Open `http://127.0.0.1:4160/portfolio-preview/`. The short PDF is at `public/portfolio-preview/jacob-darling-resume-brief.pdf`; the detailed PDF is at `public/portfolio-preview/jacob-darling-resume.pdf`.

## Rollback

The draft is confined to `public/portfolio-preview/` and this handoff. Remove those paths on this branch to discard it; the original portfolio files are unchanged.
