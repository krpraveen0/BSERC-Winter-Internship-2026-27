/* Illustrative demo content only. Confirm all program details with BSERC before use. */
window.COHORT_DATA = {
  tracks: [
    "CubeSat & Small Satellites",
    "Propulsion & Space Systems",
    "Avionics & Embedded Systems",
    "AI/ML for Defence",
    "Remote Sensing & Earth Observation",
    "Space Situational Awareness"
  ],
  projects: [
    {
      id: "cubesat-telemetry", name: "OpenSat Telemetry", emoji: "🛰️", color: "blue",
      track: "CubeSat & Small Satellites", status: "In Progress", stack: ["Python", "GNU Radio", "CubeSat"],
      description: "A learning-first telemetry and ground-station toolkit for small satellite missions.",
      problem: "How might a student team make satellite telemetry easier to decode, inspect, and share?",
      members: ["Aarav Mehta", "Mira Nair", "Kabir Shah"], seeking: true, updated: "2 hours ago", stars: 18,
      repo: "", docs: "",
      milestones: [{ name: "Mission concept & scope", status: "complete" }, { name: "Telemetry packet prototype", status: "active" }, { name: "Ground-station demo", status: "upcoming" }],
      contributions: [{ title: "Document packet field assumptions", type: "Good first issue", assignee: "Unassigned" }, { title: "Review decoder interface proposal", type: "Review request", assignee: "Unassigned" }]
    },
    {
      id: "propellant-lab", name: "Propellant Lab Notes", emoji: "🚀", color: "orange",
      track: "Propulsion & Space Systems", status: "Ideation", stack: ["Python", "Jupyter", "Open data"],
      description: "A shared, safety-conscious reference notebook for comparing published propulsion concepts.",
      problem: "How can early researchers compare public propulsion data without losing source context?",
      members: ["Devika Rao", "Ishaan Kapoor"], seeking: true, updated: "Yesterday", stars: 12,
      repo: "", docs: "",
      milestones: [{ name: "Scope & source policy", status: "active" }, { name: "Curated public references", status: "upcoming" }, { name: "Notebook walkthrough", status: "upcoming" }],
      contributions: [{ title: "Suggest public reference datasets", type: "Open task", assignee: "Unassigned" }]
    },
    {
      id: "flight-computer", name: "Flight Computer Sandbox", emoji: "🧭", color: "purple",
      track: "Avionics & Embedded Systems", status: "Review", stack: ["C++", "PlatformIO", "Hardware-in-loop"],
      description: "A simulated flight-computer environment for experimenting with resilient telemetry workflows.",
      problem: "Can a repeatable simulator help teams test avionics logic before hardware is available?",
      members: ["Rohan Iyer", "Sana Khan", "Aditya Bose"], seeking: true, updated: "3 days ago", stars: 24,
      repo: "", docs: "",
      milestones: [{ name: "Simulator requirements", status: "complete" }, { name: "Fault-injection scenarios", status: "complete" }, { name: "Community review", status: "active" }],
      contributions: [{ title: "Test sensor dropout scenario", type: "Open task", assignee: "Unassigned" }, { title: "Review simulator quickstart", type: "Review request", assignee: "Unassigned" }]
    },
    {
      id: "satvision", name: "SatVision Change Maps", emoji: "🌍", color: "green",
      track: "Remote Sensing & Earth Observation", status: "In Progress", stack: ["Python", "Rasterio", "Open satellite data"],
      description: "An open-data exploration of clear, explainable change detection on satellite imagery.",
      problem: "How can newcomers explore change detection while keeping data provenance visible?",
      members: ["Tara Menon", "Nikhil Verma"], seeking: true, updated: "4 days ago", stars: 31,
      repo: "", docs: "",
      milestones: [{ name: "Choose public imagery sources", status: "complete" }, { name: "Baseline comparison notebook", status: "active" }, { name: "Reproducible demo", status: "upcoming" }],
      contributions: [{ title: "Add data-source citation cards", type: "Good first issue", assignee: "Unassigned" }]
    },
    {
      id: "signal-lab", name: "Signal Lab", emoji: "📡", color: "pink",
      track: "AI/ML for Defence", status: "In Progress", stack: ["Python", "PyTorch", "Jupyter"],
      description: "A responsible ML sandbox for learning from synthetic signal data and documenting model limits.",
      problem: "How do we teach signal classification while making uncertainty and dataset limitations explicit?",
      members: ["Mira Nair", "Zoya Ali", "Arjun Das"], seeking: false, updated: "1 week ago", stars: 16,
      repo: "", docs: "",
      milestones: [{ name: "Synthetic-data baseline", status: "complete" }, { name: "Evaluation notes", status: "active" }, { name: "Peer feedback", status: "upcoming" }],
      contributions: [{ title: "Review model card draft", type: "Review request", assignee: "Unassigned" }]
    },
    {
      id: "orbit-watch", name: "Orbit Watch", emoji: "✨", color: "teal",
      track: "Space Situational Awareness", status: "Completed", stack: ["Python", "Astropy", "Public orbital data"],
      description: "A small educational dashboard prototype for visualizing publicly available orbital elements.",
      problem: "Can public orbital data be presented in a welcoming, understandable way for cohort newcomers?",
      members: ["Kabir Shah", "Tara Menon"], seeking: false, updated: "2 weeks ago", stars: 27,
      repo: "", docs: "",
      milestones: [{ name: "Data-source notes", status: "complete" }, { name: "Visualization prototype", status: "complete" }, { name: "Demo & handoff", status: "complete" }],
      contributions: [{ title: "Explore the project handoff", type: "Good first issue", assignee: "Unassigned" }]
    }
  ],
  members: [
    { name: "Aarav Mehta", initials: "AM", color: "blue", role: "Systems thinker", skills: ["Python", "RF", "Documentation"], projects: ["OpenSat Telemetry"], points: 340, badges: ["Early builder", "Helpful reviewer"], activity: "Mapped a first-pass telemetry packet format." },
    { name: "Mira Nair", initials: "MN", color: "pink", role: "ML explorer", skills: ["Python", "PyTorch", "Signal processing"], projects: ["OpenSat Telemetry", "Signal Lab"], points: 315, badges: ["Peer mentor"], activity: "Shared notes on making model limits easy to find." },
    { name: "Kabir Shah", initials: "KS", color: "orange", role: "Radio tinkerer", skills: ["GNU Radio", "C++", "Linux"], projects: ["OpenSat Telemetry", "Orbit Watch"], points: 290, badges: ["Open source"], activity: "Added a new ground-station demo idea." },
    { name: "Devika Rao", initials: "DR", color: "green", role: "Research organizer", skills: ["Propulsion", "Python", "Research"], projects: ["Propellant Lab Notes"], points: 260, badges: ["Good first issue"], activity: "Collected public sources for a propulsion reading list." },
    { name: "Ishaan Kapoor", initials: "IK", color: "purple", role: "Notebook builder", skills: ["Jupyter", "Data analysis", "Git"], projects: ["Propellant Lab Notes"], points: 240, badges: ["Community spark"], activity: "Proposed a source-first notebook template." },
    { name: "Rohan Iyer", initials: "RI", color: "teal", role: "Embedded developer", skills: ["C++", "PlatformIO", "Testing"], projects: ["Flight Computer Sandbox"], points: 225, badges: ["Early builder"], activity: "Built the first simulator fault scenario." },
    { name: "Sana Khan", initials: "SK", color: "pink", role: "Avionics researcher", skills: ["Embedded systems", "Systems design", "Docs"], projects: ["Flight Computer Sandbox"], points: 210, badges: ["Helpful reviewer"], activity: "Reviewed the flight computer quickstart." },
    { name: "Aditya Bose", initials: "AB", color: "blue", role: "Test engineer", skills: ["C++", "Simulation", "QA"], projects: ["Flight Computer Sandbox"], points: 190, badges: ["Open source"], activity: "Suggested checks for sensor dropouts." },
    { name: "Tara Menon", initials: "TM", color: "green", role: "Earth observation fan", skills: ["Remote sensing", "Python", "GIS"], projects: ["SatVision Change Maps", "Orbit Watch"], points: 180, badges: ["Peer mentor"], activity: "Explained imagery provenance in a project note." },
    { name: "Nikhil Verma", initials: "NV", color: "orange", role: "Geospatial developer", skills: ["Rasterio", "Python", "Data viz"], projects: ["SatVision Change Maps"], points: 165, badges: ["Good first issue"], activity: "Started a reproducible imagery comparison notebook." },
    { name: "Zoya Ali", initials: "ZA", color: "purple", role: "Responsible AI advocate", skills: ["PyTorch", "Evaluation", "Writing"], projects: ["Signal Lab"], points: 155, badges: ["Helpful reviewer"], activity: "Drafted evaluation questions for synthetic data." },
    { name: "Arjun Das", initials: "AD", color: "teal", role: "Signal learner", skills: ["Python", "DSP", "Visualization"], projects: ["Signal Lab"], points: 130, badges: ["Community spark"], activity: "Shared a visualization concept for signal examples." }
  ],
  feed: [
    { type: "announcement", icon: "📣", title: "Welcome to the cohort workspace", body: "A place to find collaborators, share small wins, and make project contributions visible. Everything here is demo content until cohort details are confirmed.", author: "Community team", time: "Today", tag: "Announcement" },
    { type: "update", icon: "🛰️", title: "OpenSat Telemetry posted a project update", body: "A first-pass packet format is taking shape. The team is looking for a reviewer to sanity-check the field assumptions.", author: "Aarav Mehta", time: "2 hours ago", tag: "Project update", projectId: "cubesat-telemetry" },
    { type: "shoutout", icon: "✨", title: "Peer shout-out: Sana made review easier", body: "Thanks for turning the simulator setup notes into a clear, friendly walkthrough for newcomers.", author: "Rohan Iyer", time: "Yesterday", tag: "Shout-out" },
    { type: "discussion", icon: "💬", title: "Discussion: what makes a good project handoff?", body: "Share the one thing you wish every new contributor could find in the first five minutes.", author: "Tara Menon", time: "2 days ago", tag: "Discussion" }
  ],
  events: [
    { title: "Cohort kickoff", date: "Date to be confirmed", kind: "Cohort milestone", detail: "Placeholder — confirm the official cohort start date with BSERC." },
    { title: "Project scope check-in", date: "Date to be confirmed", kind: "Project milestone", detail: "Configurable checkpoint for teams to share their problem statement and scope." },
    { title: "Mid-cohort demo", date: "Date to be confirmed", kind: "Community event", detail: "Placeholder — no official demo date was verifiable." },
    { title: "Final showcase & handoff", date: "Date to be confirmed", kind: "Cohort milestone", detail: "Configurable event for sharing deliverables and project handoffs." }
  ]
};
