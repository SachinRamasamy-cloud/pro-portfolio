export const PROJECTS = [
  {
    "id": "alcor",
    "title": "ALCOR",
    "year": 2026,
    "featured": true,
    "category": "Machine Learning",
    "summary": "Anime and manga tracking with an adaptive recommendation engine that learns individual storytelling preferences.",
    "details": "After watching 500+ anime titles, I needed a way to remember my viewing history and find new stories that matched my taste. A conventional tracker would solve organization, but not personalized discovery.",
    "scope": "Built episode and chapter tracking, collections and a 65-dimensional user-specific regularized regression model using 32 reviewed genre, narrative and structural attributes. Incremental training supports rating corrections and removals.",
    "engagement": "Feature representation, reversible rating evidence, asynchronous training, account isolation and personalized ranking.",
    "outcome": "Recorded synthetic tests show different rankings for users with identical genre interests; 70 adaptive tests were reported passing. Real narrative catalogue and production quality validation remain pending.",
    "stack": [
      "React",
      "TypeScript",
      "FastAPI",
      "NumPy",
      "PostgreSQL",
      "Redis"
    ],
    "image": "/projects/alcor-home.webp",
    "imageAlt": "ALCOR homepage showing anime discovery and personal library navigation",
    "repo": "https://github.com/SachinRamasamy-cloud/alcor",
    "live": null
  },
  {
    "id": "arc",
    "title": "ARC",
    "year": 2026,
    "featured": true,
    "category": "API Infrastructure",
    "summary": "A centralized developer API platform for processing, storage workflows, access management and usage tracking.",
    "details": "Developers often rely on separate providers for storage, compute and other infrastructure. I wanted to reduce the integration overhead by bringing common capabilities together behind one API and dashboard.",
    "scope": "Designed modular FastAPI services, native C++ JSON/CSV processing, asynchronous jobs, scoped API keys, transactional credit reservation and settlement, usage metering and developer SDKs.",
    "engagement": "Tenant isolation, idempotency, worker leases and fencing, secure uploads and separate customer/operator applications.",
    "outcome": "The archived v0.3.3 development implementation reports 162 passing backend regression tests. Live provider, database, browser and production qualification remain pending.",
    "stack": [
      "FastAPI",
      "C++20",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Docker"
    ],
    "image": "/projects/arc.svg",
    "imageAlt": "ARC conceptual unified API architecture",
    "repo": "https://github.com/SachinRamasamy-cloud/arc/tree/29c1d1e5aa5cd70c079b3996e8523c248c198ec3",
    "live": null
  },
  {
    "id": "loadflow",
    "title": "LoadFlow",
    "year": 2026,
    "featured": true,
    "category": "Distributed Systems",
    "summary": "Health-aware load balancing with workload-sensitive backend selection, runtime routing strategy switching and live observability.",
    "details": "Equal request counts do not guarantee equal workloads. I wanted to observe real-time backend load and explore how routing could adapt as capacity and request durations change.",
    "scope": "Implemented Round Robin, Smooth Weighted Round Robin and capacity-normalized Least Connections, health checks, retries, failover and real-time SSE telemetry with PostgreSQL persistence.",
    "engagement": "Atomic request reservations, concurrent workloads, failure simulation and request lifecycle visualization.",
    "outcome": "Supports workload-aware backend selection and runtime algorithm switching. Fully autonomous selection of the routing algorithm remains a future direction; automated test files cover algorithms and proxy behavior.",
    "stack": [
      "Angular",
      "TypeScript",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "Docker",
      "SSE"
    ],
    "image": "loadflow",
    "imageAlt": "LoadFlow dashboard screenshot",
    "repo": "https://github.com/SachinRamasamy-cloud/loadbalancer",
    "live": null
  },
  {
    "id": "korlix",
    "title": "Korlix",
    "year": 2026,
    "featured": true,
    "category": "Developer Tools",
    "summary": "An indentation-based frontend language and Rust compiler that reduces reliance on separate UI, styling, routing and state libraries.",
    "details": "Frontend development often requires a collection of libraries and configurations just to build an interactive application. I wanted to explore a unified language-level approach.",
    "scope": "Designed .klx source files with pages, components, state, events, styles, themes, routing and API calls. The Rust compiler performs lexical analysis, parsing, validation, lowering and JIT style generation.",
    "engagement": "Language design, semantic validation, component resolution, browser-native output and runtime tooling.",
    "outcome": "Generates HTML, CSS and JavaScript without requiring React, Vue, Angular or Tailwind in the generated app. Static multipage output is stable; SPA output is experimental and Workflow Inspector is planned.",
    "stack": [
      "Rust",
      "JavaScript",
      "HTML",
      "CSS",
      "Compiler Design"
    ],
    "image": "/projects/korlix.svg",
    "imageAlt": "Korlix conceptual compiler pipeline",
    "repo": "https://github.com/SachinRamasamy-cloud/korlix",
    "live": "/korlix"
  }
]

export const FILTERS = ['All', ...new Set(PROJECTS.map(project => project.category))]

export function filterProjects(projects,mode,filter,query){const q=query.trim().toLowerCase();return projects.filter(p=>(mode!=="Featured"||p.featured)&&(filter==="All"||p.category===filter)&&[p.title,p.summary,p.scope,p.details,p.engagement,p.outcome,...p.stack].join(" ").toLowerCase().includes(q))}
