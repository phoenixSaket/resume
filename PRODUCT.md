# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Visitors who land on Saket Verma's personal resume site to judge his work. Confirmed audiences, in no ranked order:

- Hiring managers and recruiters deciding whether to interview him for lead or senior engineering roles.
- Freelance clients deciding whether to hire him to build a website or app.
- Engineering peers looking at his projects and code.
- His current employer's clients checking his background alongside his employer's work.

Visitors reach the site from a link (LinkedIn, GitHub profile, the resume PDF, the QR code on the PDF or site) and may open it on a phone or a desktop.

## Product Purpose

A personal resume and portfolio that shows who Saket is, what he has built and where he has worked, and lets visitors download his resume PDF or contact him. Success means a visitor leaves convinced he is both a team lead and a hands-on builder, and can open a project page or follow a link to download or inspect his work.

## Positioning

A lead who also builds. He leads teams professionally and, on his own, designs, builds and releases products across web, mobile, desktop and local-AI work (Mac Companion, Receipter, Digital Twin, TokenMeter, Bill Printer, Inkstead, QA Agent, GitHub Grid), with downloadable builds and public source where it exists.

## Operating Context

State as of 2026-12-03 (project list updated 2026-12-31), after pulling `origin/main` (PR #2 and #3 from the `resume-update-2026-11` branch).

- Routes: `/` is a single scrolling page (Home, About, Work, Experience, Education, Contact); `/projects/:slug` is a detail page per project with a screenshot carousel. Unknown paths redirect to `/`.
- Home: scrambling-letters name animation, a headline, years/months/days of experience counted from 6 Jan 2020, a morphing pair of line-drawing portraits, a Download Resume button (opens the PDF in a new tab) and GitHub and LinkedIn links.
- Work: 17 projects defined in `src/app/shared/projects.ts` (8 personal products, 2 unofficial Android ports, 3 client projects, 4 older personal projects). Each card has a stack icon row, a cover image and an optional link.
- Contact: no form. A QR code to the resume PDF plus LinkedIn, email (mailto) and GitHub links. The old mail backend is gone from the code.
- The resume PDF is hosted separately at `phoenixsaket.github.io/saket-resume/Saket_Verma.pdf` (returned 200 on 2026-12-03).
- Deploy: GitHub Actions builds on every push to `main` and publishes to GitHub Pages at `https://phoenixsaket.github.io/resume/` (base href `/resume/`). A CI workflow also runs on pull requests. The tracked `docs/` folder is an old build and is no longer how the site is served.

## Capabilities and Constraints

- Angular 16 with Angular Material and SCSS, no backend of its own.
- Fonts are self-hosted: Cabin (variable 400 to 700, regular and italic) and Material Icons ship as woff2 files in `src/fonts/` and are declared in `src/fonts.scss`. No font CDN. Saket decided this on 2026-12-03. Roboto is not used.
- Tech and skill icons come from `src/app/shared/tech-icons.ts` (Simple Icons and Material Design Icons paths). A name with no entry renders as a text chip, which Saket does not want for his own skills.
- Current employer, title and location as confirmed by Saket on 2026-12-03: Technical Lead at CitiusTech, Philadelphia, USA. The site says "Technical Lead" on Home, About and Experience (CitiusTech, Oct 2020 to present), and Saket chose to keep that wording. Use "Technical Lead", not "Team Lead".
- Live demos at `phoenixsaket.github.io/analyzer` and `/reviews` returned 404 on 2026-12-03. Project cards link to the public GitHub repos instead, and the old "live demo's backend" warning was removed from both cards on 2026-12-03.
- Private repos must never be linked: Receipter, Digital Twin, TokenMeter, GitHubGrid, macCompanion and bill-printer are private. Public download repos: `macCompanion-releases`, `TokenMeter-releases`, `GitHubGrid-releases`, `bill-printer-release`. Public source: `qa-agent-ui`, `qa-agent-backend`, `analyzer`, `reviews`, `farmhouse`, `notes`. All of these returned 200 on 2026-12-03.
- Added 2026-12-31: `inkstead`, `photocraft-android` and `lightcraft-android` are also private and must not be linked. Their public repos are `inkstead-releases`, `photocraft-android-releases` and `lightcraft-android-releases`.
- PhotoCraft and LightCraft are unofficial Android ports of open-source apps by the ArtCraft team (`storytold/photocraft`, `storytold/lightcraft`). Always credit the original and never present them as Saket's own apps.
- Inkstead, PhotoCraft and LightCraft each have GitHub releases and a public website on GitHub Pages (checked 2026-12-31). Their pages link the website as "Website" (Saket asked for this on 2026-12-31).
- Every project with a downloadable build has a Download section on its page: platform, requirements, version, direct file links and setup steps (Saket asked for this on 2026-12-31). Version, links and sizes are looked up on GitHub when the page opens (`latest-build.service.ts`), so a new release needs no site change (Saket asked for this on 2026-12-31). Never write a version number in `projects.ts`. If GitHub can't be asked, the buttons open its latest-release page. Keep release file names ending the same way, such as `-macOS.dmg`.
- Receipter and Digital Twin have no public link.
- QA Agent text describes the version pushed to GitHub. Saket's local copy has unpushed features (App Explorer mode) that must not be claimed until pushed.
- Skills and projects shown must be ones Saket can discuss in an interview.

## Brand Commitments

- Keep the site's original design. When adding projects or skills, extend the existing patterns (hover icon row, faded SVG word cloud that highlights the hovered skill, bordered project cards, dark theme with a green accent) rather than replacing them with new layouts. Saket rejected a grouped skill-chip grid for departing from the original design (recorded in his project memory, 2026-11-29). Use real SVG icons, not text chips.
- Name shown as SAKET VERMA, with the scrambling-letters name animation.
- Cabin is the site typeface.

## Evidence on Hand

- Work history: CitiusTech (Oct 2020 to present), ScrollRight (Jul to Sep 2020, Software Engineer), PlexusMD (Jan to Jun 2020, Intern Software Engineer). Education: MCA (VJTI, Mumbai, 2017-2020), BCA, HSC, SSC.
- Screenshots for every personal project except the PhotoCraft and LightCraft ports (about 50 images in `src/assets/Images/Projects/`), used as covers and in project-page carousels. Client projects (Forgerock Android Integration, Apple Health Kit, Apple Wallet) have no images and no links, and none should be invented.
- Client project write-ups mention "multiple client appreciations" but there are no quotes, documents or named clients.
- `resume-update/` in the working tree holds the earlier prompt and staged images. Most of it has been applied upstream; treat it as working material, not part of the site.
- Absent, so do not fabricate: client testimonials, metrics for client projects, public demos for Receipter and Digital Twin, client names.

## Product Principles

1. Every claim is checkable: a link that works, a build to download, or a public repo.
2. Show breadth through real, released work, not through lists of tools.
3. Keep the existing look; growth means more of the same patterns, not a new design.
4. Say only what is current: employer, title, location and skills must match what he would say in an interview.
5. A project that cannot be opened publicly says so plainly instead of linking to nothing.

## Accessibility & Inclusion

No product-specific requirement was established. The site must stay usable at phone width (the current layout switches at 768px).
