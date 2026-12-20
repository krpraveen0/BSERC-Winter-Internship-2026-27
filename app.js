(() => {
  const data = window.COHORT_DATA;
  const root = document.querySelector("#view-root");
  const search = document.querySelector("#global-search");
  const projectCount = document.querySelector("#project-count");
  let currentView = "home";
  let selectedProject = null;
  let projectTrack = "All tracks";
  let projectStatus = "All statuses";
  let projectStack = "All tech";
  let onlySeeking = false;

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
  const initials = (name) => name.split(" ").map((part) => part[0]).slice(0, 2).join("");
  const avatar = (name, color = "blue", extra = "") => `<span class="avatar avatar-${escapeHtml(color)} ${extra}">${escapeHtml(initials(name))}</span>`;
  const matchesSearch = (...values) => {
    const query = search.value.trim().toLowerCase();
    return !query || values.join(" ").toLowerCase().includes(query);
  };
  const projectById = (id) => data.projects.find((project) => project.id === id);
  const button = (label, action, className = "button button-secondary") => `<button class="${className}" data-action="${action}">${label}</button>`;

  function projectCard(project) {
    return `<article class="project-card">
      <div class="card-topline"><span class="project-icon icon-${escapeHtml(project.color)}">${project.emoji}</span><span class="status status-${project.status.toLowerCase().replaceAll(" ", "-")}">${escapeHtml(project.status)}</span></div>
      <button class="text-link project-title" data-project="${escapeHtml(project.id)}">${escapeHtml(project.name)} <span>↗</span></button>
      <p class="project-description">${escapeHtml(project.description)}</p>
      <div class="track-label">${escapeHtml(project.track)}</div>
      <div class="tag-row">${project.stack.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}</div>
      <div class="card-footer"><div class="avatar-stack">${project.members.map((name) => avatar(name, data.members.find((member) => member.name === name)?.color || "blue")).join("")}</div><span class="card-meta">♡ ${project.stars} &nbsp;·&nbsp; ${project.updated}</span></div>
      ${project.seeking ? '<div class="seeking"><span class="live-dot"></span> Seeking contributors</div>' : ""}
    </article>`;
  }

  function pageHeader(eyebrow, title, description, actions = "") {
    return `<div class="page-heading"><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="page-description">${description}</p></div>${actions}</div>`;
  }

  function renderHome() {
    const feed = data.feed.filter((item) => matchesSearch(item.title, item.body, item.author, item.tag));
    const activeProjects = data.projects.filter((project) => project.status === "In Progress").slice(0, 3);
    const highlights = data.members.slice().sort((a, b) => b.points - a.points).slice(0, 3);
    root.innerHTML = `${pageHeader("COHORT COMMUNITY · DEMO CONTENT", "Build something that matters.", "A home for the ideas, people, and small wins shaping our cohort.", '<button class="button button-primary" data-view="projects">Explore projects <span>↗</span></button>')}
      <div class="notice-banner"><span>ⓘ</span><div><strong>Program details are placeholders.</strong> The official 2026–27 tracks and schedule could not be verified. Update them when BSERC confirms the information.</div><button aria-label="Dismiss notice" data-action="dismiss-notice">×</button></div>
      <div class="stat-grid">
        <div class="stat-card"><span class="stat-icon">⬡</span><div><strong>${data.projects.length}</strong><span>Community projects</span></div><small>across demo tracks</small></div>
        <div class="stat-card"><span class="stat-icon">♧</span><div><strong>${data.members.length}</strong><span>Builders</span></div><small>fictional sample profiles</small></div>
        <div class="stat-card"><span class="stat-icon">◷</span><div><strong>${data.events.length}</strong><span>Milestones</span></div><small>dates to be confirmed</small></div>
      </div>
      <div class="home-grid">
        <section class="feed-column"><div class="section-heading"><div><p class="eyebrow">THE LATEST</p><h2>Community feed</h2></div><button class="text-link" data-view="timeline">View timeline →</button></div>
          ${feed.length ? `<div class="feed-list">${feed.map((item) => `<article class="feed-card"><div class="feed-icon feed-${escapeHtml(item.type)}">${item.icon}</div><div class="feed-content"><div class="feed-meta"><span>${escapeHtml(item.tag)}</span><span>·</span><span>${escapeHtml(item.time)}</span></div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.body)}</p><div class="feed-author">${avatar(item.author, "indigo")}<span>${escapeHtml(item.author)}</span>${item.projectId ? `<button class="inline-link" data-project="${escapeHtml(item.projectId)}">Open project →</button>` : ""}</div></div></article>`).join("")}</div>` : '<div class="empty-state">No updates match your search.</div>'}
        </section>
        <aside class="home-aside"><section class="aside-section"><div class="section-heading compact"><div><p class="eyebrow">IN THE WORKSHOP</p><h2>Active projects</h2></div><button class="icon-button" data-view="projects" aria-label="See all projects">↗</button></div><div class="mini-projects">${activeProjects.map((project) => `<button class="mini-project" data-project="${escapeHtml(project.id)}"><span class="project-icon icon-${escapeHtml(project.color)}">${project.emoji}</span><span><strong>${escapeHtml(project.name)}</strong><small>${escapeHtml(project.track)}</small></span><span class="mini-arrow">↗</span></button>`).join("")}</div><button class="button button-secondary full-width" data-view="projects">Browse all projects</button></section>
        <section class="aside-section leaderboard"><div class="section-heading compact"><div><p class="eyebrow">GOOD ENERGY</p><h2>Community sparks</h2></div><span class="spark">✳</span></div><p class="muted small">Illustrative peer recognition, not an official ranking.</p>${highlights.map((member, index) => `<button class="leader-row" data-view="people"><span class="rank">${String(index + 1).padStart(2, "0")}</span>${avatar(member.name, member.color)}<span class="leader-name"><strong>${escapeHtml(member.name)}</strong><small>${escapeHtml(member.badges[0])}</small></span><span class="leader-points">${member.points} <small>pts</small></span></button>`).join("")}<button class="text-link" data-view="people">Meet the cohort →</button></section></aside>
      </div>`;
  }

  function renderGlobalSearch() {
    const query = search.value.trim();
    const projects = data.projects.filter((project) => matchesSearch(project.name, project.description, project.track, project.status, project.stack.join(" "), project.members.join(" ")));
    const members = data.members.filter((member) => matchesSearch(member.name, member.role, member.skills.join(" "), member.projects.join(" "), member.badges.join(" ")));
    const updates = data.feed.filter((item) => matchesSearch(item.title, item.body, item.author, item.tag));
    const total = projects.length + members.length + updates.length;
    root.innerHTML = `${pageHeader("SEARCH THE COMMUNITY", `Results for “${escapeHtml(query)}”`, `${total} result${total === 1 ? "" : "s"} across projects, people, and updates.`)}
      ${total ? `<div class="search-results-layout">
        <section><div class="section-heading"><h2>Projects <span class="muted small">${projects.length}</span></h2></div>${projects.length ? `<div class="project-grid search-project-grid">${projects.map(projectCard).join("")}</div>` : '<p class="muted small">No matching projects.</p>'}</section>
        <section class="search-group"><div class="section-heading"><h2>People <span class="muted small">${members.length}</span></h2></div>${members.length ? members.map((member) => `<button class="search-result-row" data-view="people">${avatar(member.name, member.color)}<span><strong>${escapeHtml(member.name)}</strong><small>${escapeHtml(member.role)} · ${escapeHtml(member.skills.join(", "))}</small></span><span class="mini-arrow">↗</span></button>`).join("") : '<p class="muted small">No matching people.</p>'}</section>
        <section class="search-group"><div class="section-heading"><h2>Updates <span class="muted small">${updates.length}</span></h2></div>${updates.length ? updates.map((item) => `<button class="search-result-row" data-${item.projectId ? "project" : "view"}="${escapeHtml(item.projectId || "home")}"><span class="feed-icon feed-${escapeHtml(item.type)}">${item.icon}</span><span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.author)} · ${escapeHtml(item.tag)}</small></span><span class="mini-arrow">↗</span></button>`).join("") : '<p class="muted small">No matching updates.</p>'}</section>
      </div>` : '<div class="empty-state">No results found. Try a project name, skill, track, or update.</div>'}`;
  }

  function renderProjects() {
    let projects = data.projects.filter((project) => (projectTrack === "All tracks" || project.track === projectTrack)
      && (projectStatus === "All statuses" || project.status === projectStatus)
      && (projectStack === "All tech" || project.stack.includes(projectStack))
      && (!onlySeeking || project.seeking)
      && matchesSearch(project.name, project.description, project.track, project.status, project.stack.join(" "), project.members.join(" ")));
    const stackOptions = [...new Set(data.projects.flatMap((project) => project.stack))].sort();
    root.innerHTML = `${pageHeader("THE PROJECT DIRECTORY", "Projects", "Find a mission to join, bring your skills, and help move an idea forward.", '<span class="placeholder-pill">✳ Community-seeded demo</span>')}
      <div class="filter-toolbar"><label class="filter-label">Track<select id="track-filter"><option>All tracks</option>${data.tracks.map((track) => `<option ${projectTrack === track ? "selected" : ""}>${escapeHtml(track)}</option>`).join("")}</select></label>
        <label class="filter-label">Status<select id="status-filter"><option>All statuses</option>${["Ideation", "In Progress", "Review", "Completed"].map((status) => `<option ${projectStatus === status ? "selected" : ""}>${status}</option>`).join("")}</select></label>
        <label class="filter-label">Tech stack<select id="stack-filter"><option>All tech</option>${stackOptions.map((stack) => `<option ${projectStack === stack ? "selected" : ""}>${escapeHtml(stack)}</option>`).join("")}</select></label>
        <span class="results-count">${projects.length} projects</span><button class="button button-secondary" data-action="contributors-filter">${onlySeeking ? "✓ Seeking contributors" : "＋ Seeking contributors"}</button></div>
      ${projects.length ? `<div class="project-grid">${projects.map(projectCard).join("")}</div>` : '<div class="empty-state">No projects match these filters. Try another track or search term.</div>'}
      <div class="disclaimer-strip"><span>ⓘ</span> Tracks and sample projects are illustrative. Replace this directory with verified cohort information.</div>`;
  }

  function renderProjectDetail(project) {
    root.innerHTML = `<button class="back-link" data-view="projects">← All projects</button>
      <div class="detail-heading"><span class="project-icon icon-${escapeHtml(project.color)} large-icon">${project.emoji}</span><div><p class="eyebrow">${escapeHtml(project.track)}</p><h1>${escapeHtml(project.name)}</h1><p>${escapeHtml(project.description)}</p></div><span class="status status-${project.status.toLowerCase().replaceAll(" ", "-")}">${escapeHtml(project.status)}</span></div>
      <div class="detail-layout"><div class="detail-main">
        <section class="panel"><div class="section-heading"><h2>Mission brief</h2><span class="muted small">Demo project</span></div><h3 class="subheading">The problem we're exploring</h3><p class="body-copy">${escapeHtml(project.problem)}</p><div class="detail-tags">${project.stack.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>
          <div class="resource-row"><span>⌘</span><div><strong>Project repository</strong><small>${project.repo ? escapeHtml(project.repo) : "Not linked yet — add the cohort repository URL."}</small></div>${project.repo ? `<a class="text-link" href="${escapeHtml(project.repo)}" target="_blank" rel="noopener noreferrer">Open ↗</a>` : '<span class="muted small">Placeholder</span>'}</div>
          <div class="resource-row"><span>▤</span><div><strong>Project notes</strong><small>${project.docs ? escapeHtml(project.docs) : "Not linked yet — add shared project documentation."}</small></div>${project.docs ? `<a class="text-link" href="${escapeHtml(project.docs)}" target="_blank" rel="noopener noreferrer">Open ↗</a>` : '<span class="muted small">Placeholder</span>'}</div>
        </section>
        <section class="panel"><div class="section-heading"><div><p class="eyebrow">WHAT'S NEXT</p><h2>Milestone path</h2></div><span class="placeholder-pill">Configurable</span></div><div class="milestone-list">${project.milestones.map((milestone, index) => `<div class="milestone-row"><span class="milestone-marker ${escapeHtml(milestone.status)}">${milestone.status === "complete" ? "✓" : index + 1}</span><div><strong>${escapeHtml(milestone.name)}</strong><small>${milestone.status === "complete" ? "Complete" : milestone.status === "active" ? "In progress" : "Up next"} · No official dates assigned</small></div></div>`).join("")}</div></section>
        <section class="panel"><div class="section-heading"><div><p class="eyebrow">OPEN COLLABORATION</p><h2>Contribution board</h2></div><button class="button button-primary" data-action="join-project">＋ Offer to help</button></div><div class="contribution-list">${project.contributions.map((task) => `<div class="contribution-row"><span class="task-check">○</span><div><strong>${escapeHtml(task.title)}</strong><small>${escapeHtml(task.type)}</small></div><span class="task-assignee">${escapeHtml(task.assignee)}</span></div>`).join("")}</div></section>
      </div><aside class="detail-aside"><section class="panel"><div class="section-heading"><h2>Project crew</h2><span class="muted small">${project.members.length} builders</span></div>${project.members.map((name) => { const member = data.members.find((person) => person.name === name); return `<div class="crew-row">${avatar(name, member?.color || "blue")}<span><strong>${escapeHtml(name)}</strong><small>${escapeHtml(member?.role || "Contributor")}</small></span></div>`; }).join("")}${project.seeking ? '<div class="seeking aside-seeking"><span class="live-dot"></span> Open to contributors</div>' : '<div class="muted small">Not currently seeking contributors</div>'}</section><section class="panel"><p class="eyebrow">PROJECT DETAILS</p><div class="detail-stat"><span>Status</span><strong>${escapeHtml(project.status)}</strong></div><div class="detail-stat"><span>Updated</span><strong>${escapeHtml(project.updated)}</strong></div><div class="detail-stat"><span>Appreciations</span><strong>♡ ${project.stars}</strong></div></section></aside></div>`;
  }

  function renderPeople() {
    const members = data.members.filter((member) => matchesSearch(member.name, member.role, member.skills.join(" "), member.projects.join(" "), member.badges.join(" "))).sort((a, b) => b.points - a.points);
    root.innerHTML = `${pageHeader("PEOPLE MAKE THE MISSION", "Meet your cohort", "Find a collaborator, celebrate a contribution, and discover what people are learning.", '<span class="placeholder-pill">Fictional demo profiles</span>')}
      <div class="people-summary"><span>♧</span><strong>${data.members.length} builders</strong><span class="muted">·</span><span class="muted">Skill tags, projects, and recognition are sample data</span></div>
      ${members.length ? `<div class="people-grid">${members.map((member, index) => `<article class="person-card"><div class="person-top">${avatar(member.name, member.color, "person-avatar")}<span class="person-rank">#${index + 1} <small>community spark</small></span></div><h3>${escapeHtml(member.name)}</h3><p class="muted">${escapeHtml(member.role)}</p><div class="skill-tags">${member.skills.map((skill) => `<span class="tag">${escapeHtml(skill)}</span>`).join("")}</div><div class="person-projects"><span class="eyebrow">CONTRIBUTING TO</span>${member.projects.map((name) => `<button class="inline-link" data-project="${escapeHtml(data.projects.find((project) => project.name === name)?.id || "")}">${escapeHtml(name)} ↗</button>`).join("")}</div><div class="person-footer"><span>✦ ${member.badges.map(escapeHtml).join(" · ")}</span><strong>${member.points} pts</strong></div><p class="person-activity">“${escapeHtml(member.activity)}”</p></article>`).join("")}</div>` : '<div class="empty-state">No people match your search.</div>'}`;
  }

  function renderTimeline() {
    const events = data.events.filter((event) => matchesSearch(event.title, event.kind, event.detail));
    root.innerHTML = `${pageHeader("SHARED WAYPOINTS · CONFIGURABLE", "Cohort timeline", "A flexible milestone map — dates stay unassigned until the official schedule is confirmed.", '<span class="placeholder-pill">Dates to be confirmed</span>')}
      <div class="timeline-callout"><span>◷</span><div><strong>No official 2026–27 schedule was verifiable.</strong><p>These are editable planning prompts, not announced BSERC dates or evaluation requirements.</p></div></div>
      <div class="timeline-layout"><section class="panel timeline-panel"><div class="section-heading"><div><p class="eyebrow">PLANNING WAYPOINTS</p><h2>Program & project milestones</h2></div><span class="muted small">${events.length} prompts</span></div><div class="timeline-list">${events.map((event, index) => `<article class="timeline-item"><div class="timeline-line"><span class="timeline-dot ${index === 0 ? "current" : ""}"></span></div><div class="timeline-event"><div class="timeline-event-top"><span class="event-kind">${escapeHtml(event.kind)}</span><span class="event-date">${escapeHtml(event.date)}</span></div><h3>${escapeHtml(event.title)}</h3><p>${escapeHtml(event.detail)}</p></div></article>`).join("")}</div></section><aside class="panel calendar-panel"><p class="eyebrow">SCHEDULE STATUS</p><div class="calendar-graphic">◷</div><h2>Awaiting official dates</h2><p class="muted">Cohort leads can replace these prompts with confirmed milestones and events in <code>data.js</code>.</p><div class="calendar-legend"><span><i class="legend-green"></i> Configurable milestone</span><span><i class="legend-blue"></i> Community event</span></div></aside></div>`;
  }

  function render() {
    document.querySelectorAll(".nav-item[data-view]").forEach((item) => item.classList.toggle("active", item.dataset.view === currentView));
    document.querySelector("#breadcrumb-current").textContent = selectedProject ? selectedProject.name : ({ home: "Home", projects: "Projects", people: "People", timeline: "Timeline" }[currentView]);
    if (selectedProject) renderProjectDetail(selectedProject);
    else if (search.value.trim()) renderGlobalSearch();
    else if (currentView === "projects") renderProjects();
    else if (currentView === "people") renderPeople();
    else if (currentView === "timeline") renderTimeline();
    else renderHome();
  }

  document.addEventListener("click", (event) => {
    const viewTarget = event.target.closest("[data-view]");
    const projectTarget = event.target.closest("[data-project]");
    const actionTarget = event.target.closest("[data-action]");
    if (viewTarget) {
      event.preventDefault();
      currentView = viewTarget.dataset.view;
      selectedProject = null;
      search.value = "";
      render();
    } else if (projectTarget) {
      selectedProject = projectById(projectTarget.dataset.project);
      if (selectedProject) render();
    } else if (actionTarget) {
      const { action } = actionTarget.dataset;
      if (action === "dismiss-notice") actionTarget.closest(".notice-banner").remove();
      if (action === "contributors-filter") {
        onlySeeking = !onlySeeking;
        render();
      }
      if (action === "join-project") actionTarget.textContent = "✓ Interest noted for this demo";
    }
  });

  root.addEventListener("change", (event) => {
    if (event.target.id === "track-filter") projectTrack = event.target.value;
    if (event.target.id === "status-filter") projectStatus = event.target.value;
    if (event.target.id === "stack-filter") projectStack = event.target.value;
    if (["track-filter", "status-filter", "stack-filter"].includes(event.target.id)) render();
  });
  search.addEventListener("input", () => {
    selectedProject = null;
    render();
  });
  document.querySelector("#theme-toggle").addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
  });
  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      search.focus();
    }
    if ((event.metaKey || event.ctrlKey) && ["1", "2", "3", "4"].includes(event.key)) {
      event.preventDefault();
      currentView = ["home", "home", "projects", "people", "timeline"][Number(event.key)];
      selectedProject = null;
      render();
    }
    if (event.key === "Escape" && selectedProject) {
      selectedProject = null;
      currentView = "projects";
      render();
    }
  });
  projectCount.textContent = data.projects.length;
  render();
})();
