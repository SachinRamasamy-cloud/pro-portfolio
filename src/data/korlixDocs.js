export const korlixDocs = [
  {
    "id": "overview",
    "group": "Getting Started",
    "title": "What is Korlix?",
    "description": "Korlix is a frontend-focused language and Rust compiler using .klx files. It unifies page structure, styling, components, state, routing and data requests in a readable indentation-based syntax.",
    "text": "Generated applications use browser-native HTML, CSS and JavaScript plus the Korlix runtime for interactivity. Static multipage builds are stable; SPA output is experimental."
  },
  {
    "id": "installation",
    "group": "Getting Started",
    "title": "Installation & CLI",
    "description": "The repository documents an npm project initializer and a global CLI. Node.js 18+ is required.",
    "code": "npm create korlix@latest my-app\ncd my-app\nnpm install\nnpm run dev\n\nnpm install --global korlix\nkorlix --version\nkorlix new my-site\ncd my-site\nkorlix check\nkorlix dev",
    "text": "These are repository-documented commands; registry availability has not been independently checked. Use korlix dev, not korlix run."
  },
  {
    "id": "syntax",
    "group": "Language Guide",
    "title": "Pages & reactive state",
    "description": "A page declares its route, state and elements. Inline event blocks update state.",
    "code": "page Home at \"/\"\n  state count: int = 0\n\n  main .min-h-screen .surface-canvas .content-content\n    section .max-w-4xl .mx-auto .px-6 .py-20\n      h1 \"Interactive counter\"\n      p \"Current value: {count}\"\n      button \"Increase\" variant=primary click\n        count += 1"
  },
  {
    "id": "components",
    "group": "Language Guide",
    "title": "Components & layouts",
    "description": "Reusable components support typed props, default values and default slots. Shared layouts and application themes reduce repetition.",
    "code": "component UserCard\n  prop name: string\n  prop role: string = \"Member\"\n\n  card variant=raised\n    h3 \"{name}\"\n    p \"{role}\"\n    slot",
    "text": "The repository reports 115 registered component names; 35 have dedicated schemas and others use generic rendering. Named-slot invocation, event forwarding and complete instance-state isolation are incomplete."
  },
  {
    "id": "styling",
    "group": "Language Guide",
    "title": "Styling & themes",
    "description": "JIT style generation emits detected utility classes, with semantic theme tokens, responsive variants and light/dark/auto themes.",
    "code": "app MyApplication\n  theme auto\n\npage Home at \"/\"\n  section .surface-canvas .content-content\n    card .surface-raised .outline-outline\n      h2 \"Theme-aware content\"\n    theme-toggle"
  },
  {
    "id": "data",
    "group": "Language Guide",
    "title": "Queries & mutations",
    "description": "Declarative GET queries expose loading and error state. The runtime uses browser fetch for HTTP mutations.",
    "code": "page Users at \"/users\"\n  get users \"/api/users\"\n\n  if usersLoading\n    spinner\n  else\n    for user in users\n      profile-card\n        h3 \"{user.name}\"",
    "text": "Declarative authentication, retries, caching, cancellation and typed response shapes remain limited."
  },
  {
    "id": "compiler",
    "group": "Engineering",
    "title": "Compiler architecture",
    "description": "Rust workspace: lexical analysis, parsing, semantic validation, component and layout lowering, JIT style generation and browser-native code generation.",
    "code": ".klx source files\n  -> Lexer / parser\n  -> Semantic validation\n  -> Component and layout lowering\n  -> JIT styles\n  -> HTML + CSS + JavaScript"
  },
  {
    "id": "status",
    "group": "Engineering",
    "title": "Current scope & roadmap",
    "description": "The Workflow Inspector is a planned developer tool, not part of the current CLI. Its proposed design combines deterministic workflow analysis with development-time execution traces.",
    "text": "See the repository for the complete reference, supported syntax, examples and current limitations."
  }
]
