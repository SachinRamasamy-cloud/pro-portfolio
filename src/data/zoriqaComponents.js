export const zoriqaComponents = [
  // Navigation & Layout
  {
    name: "navbar",
    category: "Navigation & Layout",
    syntax: 'navbar "BrandTitle" [tone] [variant] [sticky/fixed]',
    tones: "primary, success, warning, danger, info, neutral, dark, light",
    variants: "solid, soft, outline, minimal",
    description: "Compiles to an semantic page header bar with title slot and navigation links container.",
    example: `navbar "Zoriqa Console" dark sticky:
  row gap-4:
    link "Features" to "/features"
    link "Pricing" to "/pricing"
    btn "Login" primary minimal
`,
    behavior: "Generates <header> wrapper with responsive hamburger triggers on smaller viewport widths."
  },
  {
    name: "footer",
    category: "Navigation & Layout",
    syntax: 'footer "CopyrightText" [tone] [variant]',
    tones: "primary, success, warning, danger, info, neutral, dark, light",
    variants: "solid, soft, outline, minimal",
    description: "Generates a page footer container displaying copyright notices, legal links, and social anchors.",
    example: `footer "© 2026 Zoriqa Project" neutral minimal:
  row gap-2:
    link "Privacy Policy" to "/privacy"
    link "Contact Support" to "/contact"
`,
    behavior: "Compiles to a <footer> tag with utility styling classes automatically injected."
  },
  {
    name: "sidebar",
    category: "Navigation & Layout",
    syntax: "sidebar [tone] [variant]",
    tones: "neutral, dark, light",
    variants: "solid, soft, outline",
    description: "Injects a collapsible navigation sidebar designed for dashboard frameworks.",
    example: `sidebar dark:
  link "Overview" to "/overview" active
  link "Pipelines" to "/pipelines"
  link "Settings" to "/settings"
`,
    behavior: "Compiles to an <aside> tag with sticky bounds and smooth width transitions."
  },
  {
    name: "tabs",
    category: "Navigation & Layout",
    syntax: "tabs [stateRef]",
    tones: "neutral, primary",
    variants: "solid, outline, minimal",
    description: "Renders an tab navigation header that switches the visible viewport panels.",
    example: `state activeTab = "general"
tabs activeTab:
  tab "General" value "general"
  tab "Security" value "security"
  tab "Billing" value "billing"
`,
    behavior: "Compiles to buttons that hook into activeTab state, conditionally showing slotted views based on selected values."
  },
  {
    name: "modal",
    category: "Navigation & Layout",
    syntax: "modal [isOpenStateRef]",
    tones: "neutral",
    variants: "solid, soft",
    description: "Inserts a screen-centered dialog popup overlay with backdrop-blur dimming controls.",
    example: `state modalOpen = false
modal modalOpen:
  h2 "Confirm Reset" bold
  p "Are you sure you want to restore compiler configurations?"
  row gap-2 justify-end:
    btn "Cancel" neutral outline:
      on click:
        modalOpen = false
    btn "Confirm" danger solid:
      on click:
        resetCompiler()
`,
    behavior: "Inserts modal elements inside a teleport container at body root level, toggling visibility based on states."
  },

  // Content
  {
    name: "hero",
    category: "Content",
    syntax: 'hero "HeadlineText" subtitle "Text" action "Text" to "Path" [tone] [variant]',
    tones: "primary, success, warning, danger, info, neutral",
    variants: "solid, soft, minimal",
    description: "Creates an immersive banner block with huge headings, subtitles, and CTA buttons.",
    example: `hero "Automated Compilation Engine" subtitle "Zero-runtime optimization for lightweight web architectures." action "Install CLI" to "/docs/install" primary soft`,
    behavior: "Renders a flex-column layout with display typographic scaling and built-in vertical spacing margins."
  },
  {
    name: "timeline",
    category: "Content",
    syntax: "timeline",
    tones: "primary, neutral",
    variants: "solid, outline",
    description: "Displays chronological milestones, audit histories, or release timelines.",
    example: `timeline:
  event "V1.0 Shipped" date "Jan 2026":
    p "Static site builder functionality finished."
  event "V1.1 Shipped" date "Mar 2026":
    p "Dynamic path-based SPA routes resolved."
`,
    behavior: "Generates vertical list layout containing timeline icons, lines, and custom formatted date headers."
  },
  {
    name: "faq",
    category: "Content",
    syntax: "faq",
    tones: "neutral",
    variants: "solid, soft, minimal",
    description: "Produces accordion sections designed to answer frequent development questions.",
    example: `faq:
  item "How is JIT CSS resolved?":
    p "The compiler parses syntax flags and builds only required CSS class specifications."
  item "Can I use external JS?":
    p "Yes, using the script block you can bind callbacks to the global window environment."
`,
    behavior: "Creates toggling detail summary panels with native accordion keyboard accessibility hooks."
  },
  {
    name: "gallery",
    category: "Content",
    syntax: "gallery [cols N]",
    tones: "neutral",
    variants: "outline, solid",
    description: "Formats a structural grid of images or graphic assets with responsive columns.",
    example: `gallery cols 3:
  img "/screenshot1.png" alt "Overview panel"
  img "/screenshot2.png" alt "AST details"
  img "/screenshot3.png" alt "CLI output"
`,
    behavior: "Generates responsive CSS grid configuration mapping widths to column breakpoints."
  },
  {
    name: "testimonial",
    category: "Content",
    syntax: 'testimonial "QuoteBody" author "Name" role "Title"',
    tones: "primary, neutral",
    variants: "solid, soft, outline",
    description: "Creates a formatted quote card featuring reviewer images, details, and ratings.",
    example: `testimonial "Zoriqa slashed our application bundle size by 85%." author "Jane Doe" role "Lead Engineer":
  avatar "/avatar.jpg"
  rating 5
`,
    behavior: "Compiles quote panels with quotation styling overlays and structured card grids."
  },

  // Cards & Business
  {
    name: "stat-card",
    category: "Cards & Business",
    syntax: 'stat-card "Value" label "Label" [tone] [variant]',
    tones: "primary, success, warning, danger, info, neutral",
    variants: "solid, soft, outline",
    description: "A compact box displaying high-level key metrics, status indicators, and percentage trends.",
    example: `stat-card "85.2KB" label "Bundle Size" success soft:
  trend "+12% optimization" success
`,
    behavior: "Compiles metrics displays with heavy font weights and aligned metric headers."
  },
  {
    name: "feature-card",
    category: "Cards & Business",
    syntax: 'feature-card "Title" [tone] [variant]',
    tones: "primary, success, warning, danger, info, neutral",
    variants: "solid, soft, outline",
    description: "A presentation box for features, combining icons, bold titles, and paragraph details.",
    example: `feature-card "Instant Hot Reload" primary outline:
  icon "fa-solid fa-bolt"
  p "Dev server syncs code changes to active browser view in less than 50ms."
`,
    behavior: "Renders layout block with subtle hover scales, shadow glows, and icon headers."
  },
  {
    name: "profile-card",
    category: "Cards & Business",
    syntax: 'profile-card "Name" role "Title"',
    tones: "neutral",
    variants: "solid, soft, outline",
    description: "A user card showing avatars, social coordinates, biographic data, and messaging triggers.",
    example: `profile-card "Sachin R" role "SaaS Architect":
  avatar "/profile.jpg"
  bio "Developing compilers and scalable reactive web platforms."
  social "github" url "https://github.com"
`,
    behavior: "Generates profile layouts matching avatar bounds with social grids."
  },
  {
    name: "pricing-card",
    category: "Cards & Business",
    syntax: 'pricing-card "PlanName" price "Price" [popular]',
    tones: "primary, neutral",
    variants: "solid, soft, outline",
    description: "Compiles subscription pricing blocks, feature bullet lists, and CTA action buttons.",
    example: `pricing-card "Enterprise Plan" price "$99/mo" popular:
  feature "Priority SLA support"
  feature "Unlimited build nodes"
  action "Select Enterprise" to "/signup" primary solid
`,
    behavior: "Renders item blocks. Setting 'popular' adds a badge and glows the borders with accent tones."
  },
  {
    name: "dashboard-card",
    category: "Cards & Business",
    syntax: 'dashboard-card "HeaderTitle"',
    tones: "neutral",
    variants: "solid, soft, outline",
    description: "A comprehensive wrapper for dashboard blocks, featuring header settings and footer summaries.",
    example: `dashboard-card "AST Diagnostics":
  actions:
    btn "Export AST" xs outline
  view:
    p "Syntax tree compiled with 0 warning flags."
`,
    behavior: "Creates structural card blocks containing separated slots for headers, operations, and grid details."
  },

  // Feedback
  {
    name: "alert",
    category: "Feedback",
    syntax: 'alert "MessageText" [tone] [variant]',
    tones: "primary, success, warning, danger, info, neutral",
    variants: "solid, soft, outline",
    description: "Displays status messages, success confirmations, warning notifications, or crash exceptions.",
    example: `alert "Critical: Variable count is assigned to Let binding" danger soft:
  on dismiss:
    alertOpen = false
`,
    behavior: "Creates full-width alerts. Supports icon prefixes mapped to selected tone values."
  },
  {
    name: "badge",
    category: "Feedback",
    syntax: 'badge "LabelText" [tone] [variant]',
    tones: "primary, success, warning, danger, info, neutral",
    variants: "solid, soft, outline",
    description: "A small indicator displaying counts, tags, status labels, or build versions.",
    example: `badge "ZQ-E203" danger outline`,
    behavior: "Generates inline badges with padded rounded borders and text scaling."
  },

  // Forms & Controls
  {
    name: "btn-group",
    category: "Forms & Controls",
    syntax: "btn-group",
    tones: "neutral",
    variants: "outline, minimal",
    description: "Combines buttons into a single horizontal block with joined borders.",
    example: `btn-group:
  btn "Edit" outline
  btn "Preview" outline active
  btn "Source" outline
`,
    behavior: "Renders nested buttons, removing left/right borders and corners to form a cohesive block."
  },
  {
    name: "search-bar",
    category: "Forms & Controls",
    syntax: "search-bar [stateRef] [placeholder]",
    tones: "neutral",
    variants: "solid, outline",
    description: "An input box pre-configured with search icons, delete triggers, and enter handlers.",
    example: `state query = ""
search-bar query placeholder "Search compiler options...":
  on search:
    runSearch()
`,
    behavior: "Compiles into wrapper with magnifying glass prefix, clear buttons, and debounced typing binders."
  },
  {
    name: "file-drop",
    category: "Forms & Controls",
    syntax: "file-drop [onFileDropActionRef]",
    tones: "primary, neutral",
    variants: "outline",
    description: "Creates drag-and-drop file upload zones with visual upload status indications.",
    example: `file-drop handleSourceUpload:
  p "Drag your .zq files here, or browse local folders"
`,
    behavior: "Compiles to drag-events container tracking hovering states to toggle border dashes."
  },
  {
    name: "otp-input",
    category: "Forms & Controls",
    syntax: "otp-input [stateRef] length N",
    tones: "neutral",
    variants: "solid, outline",
    description: "Displays separate digital input boxes for verification codes, code-auth, or pins.",
    example: `state pinCode = ""
otp-input pinCode length 6:
  on complete:
    verifyAuthCode()
`,
    behavior: "Generates custom code boxes that forward focus inputs automatically to adjacent boxes."
  },
  {
    name: "checkbox",
    category: "Forms & Controls",
    syntax: 'checkbox [stateRef] label "Label"',
    tones: "primary, success",
    variants: "solid, outline",
    description: "A checkbox controller binding boolean states directly to checkboxes.",
    example: `state enableJit = true
checkbox enableJit label "Enable JIT Compiler CSS"
`,
    behavior: "Renders stylized checkboxes with custom transition layouts for mark checks."
  },
  {
    name: "radio",
    category: "Forms & Controls",
    syntax: 'radio [stateRef] value "Val" label "Label"',
    tones: "primary",
    variants: "solid, outline",
    description: "A radio selection button mapping selected values into target properties.",
    example: `state outputFormat = "html"
radio outputFormat value "html" label "HTML + JS"
radio outputFormat value "wasm" label "WebAssembly (WASM)"
`,
    behavior: "Renders circles that show fill glows when value strings match active states."
  },
  {
    name: "switch",
    category: "Forms & Controls",
    syntax: 'switch [stateRef] label "Label"',
    tones: "primary, success, info",
    variants: "solid",
    description: "A toggle switch control wrapping checkbox functions inside sliding buttons.",
    example: `state watchMode = false
switch watchMode label "CLI File Watcher"
`,
    behavior: "Compiles into sliding toggle pills with smooth spring transitions."
  },
  {
    name: "range",
    category: "Forms & Controls",
    syntax: "range [stateRef] min N max N step N",
    tones: "primary",
    variants: "solid",
    description: "A slider control used to define numbers, thresholds, ports, or scaling values.",
    example: `state buildPort = 3000
range buildPort min 1000 max 9000 step 1:
  helper-text "Local Host Port: " + buildPort
`,
    behavior: "Generates slide bars tracking mouse positions to adjust binding properties."
  },
  {
    name: "helper-text",
    category: "Forms & Controls",
    syntax: 'helper-text "MessageText" [tone]',
    tones: "neutral, success, warning, danger",
    variants: "minimal",
    description: "Displays small contextual notes beneath inputs, fields, or controls.",
    example: `helper-text "Default dev server port is 3000" neutral`,
    behavior: "Renders text blocks styled with small, light font weights and semantic colors."
  },
  {
    name: "field",
    category: "Forms & Controls",
    syntax: 'field label "LabelName"',
    tones: "neutral",
    variants: "minimal",
    description: "Form input wrappers that link input tags, labels, and helper notes together.",
    example: `state appTitle = ""
field label "Application Title":
  input bind appTitle placeholder "My Zoriqa App"
  helper-text "App titles determine the index document header"
`,
    behavior: "Renders vertical panels mapping child inputs to layouts, handling focused state changes."
  }
];
