# Orbit — BSERC Cohort Hub

A lightweight, responsive community dashboard concept for the BSERC Defence Space Winter Internship 2026–27 cohort. It is built with static HTML, CSS, and vanilla JavaScript; there is no backend, build step, or dependency installation.

## Important: demo content, not official program information

The public program site (`https://internship.bserc.org/`) could not be reached during research because its hostname did not resolve. Consequently, this repository does **not** claim that any track, milestone, event, date, deliverable, evaluation criterion, or cohort terminology is official. The sample tracks and projects are illustrative, member profiles are fictional, and timeline dates are explicitly unassigned. Confirm details with BSERC before treating this dashboard as an authoritative cohort resource.

## Run locally

From the repository root, start a static web server:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000>. Alternatively, open `index.html` directly in a modern browser. The dashboard uses system font fallbacks and does not require network access.

## Dashboard features

- **Home:** community announcements, project updates, discussions, peer shout-outs, active projects, and sample recognition.
- **Projects:** six example projects with track/status/technology-stack filters, a global search, contributor availability, milestone paths, and contribution boards.
- **Project workspace:** problem statement, team, repository/docs placeholders, milestone progress, open contribution ideas, and an “Offer to help” demo action.
- **People:** twelve fictional cohort profiles with skills, projects, activity, and illustrative peer badges/points.
- **Timeline:** configurable planning prompts whose dates remain “to be confirmed.”
- **Responsive appearance:** dark default theme, light-theme toggle, and keyboard shortcuts (`⌘/Ctrl+K` for search; `⌘/Ctrl+1–4` for navigation).

## Data schema and maintenance

All seed content is in [`data.js`](data.js), separate from rendering and styling. `window.COHORT_DATA` contains:

- `tracks`: project category labels. Replace illustrative labels with confirmed BSERC terminology.
- `projects`: `id`, `name`, `emoji`, `color`, `track`, `status`, `stack`, `description`, `problem`, `members`, `seeking`, `updated`, `stars`, `repo`, `docs`, `milestones`, and `contributions`.
- `members`: fictional `name`, `initials`, `color`, `role`, `skills`, `projects`, `points`, `badges`, and `activity`.
- `feed`: sample announcements and updates; `projectId` can link an item to a project.
- `events`: planning `title`, `date`, `kind`, and `detail`; enter confirmed dates only when available.

To add a project, add an object to `projects` with a unique `id` and use an existing `track` label. Add matching names to `members` and add a feed `projectId` only when useful. Update both sides when renaming a project or contributor. Add confirmed repository and documentation links as URLs in `repo` and `docs`; leave them empty until verified. A contribution uses `title`, `type` (for example, “Good first issue”, “Open task”, or “Review request”), and `assignee`.

To onboard cohort members, replace the fictional entries in `members` with approved profile data and update each project's `members` list. Keep consent and privacy in mind; do not add personal contact details. Maintain recognition points and badges using a transparent cohort process rather than treating the demo leaderboard as an official ranking.

The interface reads the data in `app.js`; theme and responsive layout rules are in `styles.css`. No persistence is implemented: edits to `data.js` are the source of truth for this static demo, and interactive search/filters stay in the browser only.
