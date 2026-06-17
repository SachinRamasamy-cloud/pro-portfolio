export const zoriqaDocs = [
  {
    id: "what-is-zoriqa",
    group: "Getting Started",
    title: "What is Zoriqa?",
    description: "Zoriqa is a modern programming language designed for simplicity, readability, and rapid development.",
    textBlocks: [
      "The name Zoriqa represents Zero Friction, Readability, and Quick Development — the core principles behind the language.",
      "Zoriqa was created to reduce complexity, improve developer productivity, and provide a clean, intuitive coding experience for building modern applications."
    ]
  },
  {
    id: "where-can-i-get",
    group: "Getting Started",
    title: "Where can I get Zoriqa?",
    description: "The npm manager will be released soon after pilot testing and proper guidance.",
    textBlocks: [
      "Zoriqa is currently in the pilot testing phase to make sure everything runs smoothly before release. Once testing is complete and documentation guides are ready, the packages will be published to npm for easy installation."
    ]
  },
  {
    id: "overview",
    group: "Getting Started",
    title: "Overview",
    description: "Zoriqa is a specialized frontend programming language and toolchain designed for compiling modern web applications and single-page apps (SPAs) with zero runtime styling overhead.",
    textBlocks: [
      "Zoriqa reimagines frontend development by integrating template markup, component state management, a JIT CSS utility engine, and a design token library into a single compilable file format (.zq). Powered by a high-performance compiler, it transforms declarative UI logic into standard HTML, minimal reactive JavaScript, and a stylesheet containing only the CSS rules actually utilized by the application.",
      "By performing layout validation, design consistency checks, and utility CSS extraction at compile time, Zoriqa ensures fast page load times and consistent aesthetics without loading heavy runtime design frameworks."
    ],
    features: [
      { title: "Indentation & Braces", desc: "Supports both Python-style indentation and traditional C-style curly braces for styling and markup definitions." },
      { title: "JIT CSS Compilation", desc: "Performs layout-aware static analysis to generate optimized tailwind-like utility CSS on-the-fly." },
      { title: "Zero-Bloat Components", desc: "Compiles a library of 27 pre-designed enterprise components down to clean, semantic HTML primitives." },
      { title: "Deterministic State", desc: "Injects scoped reactive states into page-level scopes using deterministic namespacing to prevent conflicts." }
    ],
    stats: [
      { label: "File Extension", value: ".zq" },
      { label: "Compiler Engine", value: "Rust (zoriqa-cli)" },
      { label: "Design System", value: "27 Built-in Components" },
      { label: "CSS Overhead", value: "0% Unused Rules" }
    ],
    examples: [
      {
        title: "Simple Zoriqa Page",
        language: "zoriqa",
        code: `import "zoriqa/ui"

page Home:
  title "Simple Home Page"

  // 1. Navbar Component
  navbar "My Brand" primary dark:
    link "Home" to "/"
    link "About" to "/about"
    link "Contact" to "/contact"

  // 2. Hero Component with inline properties
  hero "Supercharge Your Website" subtitle "Built with zero-bloat reactive components" action "Get Started" to "/docs" primary

  // 3. Simple standalone Button
  btn "Click Me" success large`
      }
    ]
  },
  {
    id: "syntax",
    group: "Getting Started",
    title: "Language Syntax",
    description: "Zoriqa supports two syntax variations: Indentation-based (similar to Python or Jade) and Curly Brace-based (similar to Rust or JS). Both parse into the exact same Abstract Syntax Tree (AST).",
    textBlocks: [
      "The language syntax relies on a clean anatomy structure: tag_or_component [arguments] [properties] [flags] [: children]. This format allows developers to quickly declare page elements, configure design tokens, and style layouts in a single unified line.",
      "Arguments represent core variables or primary text values. Properties represent key-value parameters (like `to='/about'`). Flags represent boolean styles, tones, or variants (like `primary`, `solid`, `disabled`). Children represent nested components declared on indented lines or within nested blocks."
    ],
    examples: [
      {
        title: "Indentation-based Syntax",
        language: "zoriqa",
        code: `page Home:
  title "Zoriqa Home"

  view:
    h1 "Welcome" bold primary
    p "This is indentation-based markup." muted`
      },
      {
        title: "Brace-based Syntax",
        language: "zoriqa",
        code: `page Home {
  title "Zoriqa Home"

  view {
    h1 "Welcome" bold primary
    p "This is brace-based markup." muted
  }
}`
      }
    ]
  },
  {
    id: "compiler-pipeline",
    group: "Getting Started",
    title: "Compiler Pipeline",
    description: "The Zoriqa compiler performs a multi-stage compilation process to output pure, static web assets with reactive client-side script binding.",
    textBlocks: [
      "1. Lexer: Tokenizes the raw source (.zq) files, recognizing indentation steps, strings, keywords, operators, and literals.",
      "2. Parser: Converts the token stream into an Abstract Syntax Tree (AST) representing the structure of pages, components, variables, events, and layouts.",
      "3. Validation: Runs semantic checks to verify bindings, ensure layouts have exactly one slot, confirm variable types, and spot spelling mistakes in styling utilities.",
      "4. Design Kit Transform: Resolves the 27 built-in components (Tier 2) into their semantic HTML layout primitives.",
      "5. JIT CSS Extraction: Scans all classes and design variants, looks up theme parameters, and writes a stylesheet containing only the required rules.",
      "6. Code Generation: Emits index.html, zoriqa.css, and app.js (containing reactivity handlers, SPA route records, and window event listeners)."
    ]
  },
  {
    id: "native-tags",
    group: "Core Language",
    title: "Native Tags",
    description: "Zoriqa maps native keywords directly to semantic HTML elements while injecting layout and typography utilities.",
    textBlocks: [
      "Native tags serve as the building blocks of Zoriqa interfaces. The compiler processes these tags into optimized HTML markup with pre-configured accessibility attributes.",
      "Unlike standard HTML tags, Zoriqa native tags accept short-hand flags (such as `bold`, `muted`, `primary`) and direct CSS utility declarations."
    ]
  },
  {
    id: "jit-css",
    group: "Core Language",
    title: "JIT CSS Utilities",
    description: "The compiler features a built-in JIT CSS utility engine that generates style rules on-the-fly based on properties declared on elements.",
    textBlocks: [
      "Zoriqa utility classes provide spacing, grid setups, colors, flex orientations, borders, heights, widths, and opacities.",
      "Zoriqa supports 22 color hues natively resolved into styling attributes, including Slate & Grays (slate, gray, zinc, neutral, stone), Warm Colors (red, orange, amber, yellow), and Cool Colors (lime, green, emerald, teal, cyan, sky, blue, indigo, violet, purple, fuchsia, pink, rose). The valid shade scale consists of 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, and 950 (note: shade 150 is invalid).",
      "Color classes are generated dynamically by prefixing the hues and shades: Background Colors (bg-[hue]-[shade], e.g., bg-blue-600), Text Colors (text-[hue]-[shade], e.g., text-gray-800), and Border Colors (border-[hue]-[shade], e.g., border-gray-200). It also supports absolute color values like bg-white, bg-black, bg-transparent, text-white, and border-transparent.",
      "For advanced styling, Zoriqa supports Opacity-Suffixed Colors (e.g. bg-blue-500/10 which compiles to rgba(59, 130, 246, 0.1)), Gradient Background direction filters (bg-gradient-to-r, bg-gradient-to-l, bg-gradient-to-t, bg-gradient-to-b), Gradient Stops (from-[hue]-[shade], via-[hue]-[shade], to-[hue]-[shade]), and Shadow Colors (shadow-[hue]-[shade]/[val], e.g., shadow-indigo-500/25) to easily configure shadow glow hues.",
      "Because the JIT compiler analyzes styling attributes during build time, any unknown class triggers a helpful warning. For example, typing `p-5` instead of valid spacing `p-4` or `p-6` outputs a compilation warning suggesting the closest valid utility."
    ],
    examples: [
      {
        title: "Fast Styling JIT CSS Example",
        language: "zoriqa",
        code: `card p-6 bg-blue-600 text-white rounded-xl shadow-lg:
  h2 "Fast Styling"
  p "Only used utilities are generated."`
      }
    ]
  },
  {
    id: "color-classes",
    group: "Core Language",
    title: "Color Classes",
    description: "Zoriqa supports dynamic Tailwind-compatible color utilities for styling backgrounds, text, and borders across 22 color hues and 11 shades.",
    textBlocks: [
      "Color classes are generated dynamically by prefixing the color hues and shades. Supported options include background colors (bg-[hue]-[shade]), text colors (text-[hue]-[shade]), and border colors (border-[hue]-[shade]).",
      "You can also use absolute colors like white, black, transparent, and inherit, as well as customize opacity using the slash suffix format (e.g., bg-blue-500/10 compiles to an rgba value with 10% opacity). Below is the complete interactive grid of all supported colors."
    ],
    examples: [
      {
        title: "Color Utilities Usage",
        language: "zoriqa",
        code: `page Home:
  title "Color Demo"

  view bg-slate-50 p-6:
    card bg-white p-6 rounded-xl shadow-lg:
      h2 "Color Utilities" text-indigo-900 bold
      p "Using Tailwind CSS-style color classes in Zoriqa." text-gray-600
      btn "Get Started" bg-indigo-600 text-white rounded-lg`
      }
    ]
  },
  {
    id: "theme-tones-variants",
    group: "Core Language",
    title: "Theme, Tones & Variants",
    description: "Zoriqa builds design cohesion through a structured configuration of semantic color tones and button/card variants.",
    textBlocks: [
      "By applying tones and variants as tags or flags directly to components, developers maintain a clean separation of layout structure and design intent.",
      "Each tone automatically maps to a set of light/dark background, border, and text CSS color variables, while variants dictate the opacity, borders, and fills."
    ],
    examples: [
      {
        title: "Tones and Variants in Action",
        language: "zoriqa",
        code: `alert "Saved successfully" success soft
badge "Beta" warning outline
pricing-card "Pro" "$29/mo" popular`
      }
    ]
  },
  {
    id: "built-in-components",
    group: "Component Library",
    title: "Built-in Components",
    description: "Zoriqa features a standardized library of 27 responsive components that handle common design structures.",
    textBlocks: [
      "Importing `zoriqa/ui` registers these 27 components, which compile directly into design-approved HTML layouts. They are organized into five primary groups: Navigation & Layout, Content, Cards & Business, Feedback, and Forms & Controls.",
      "Because these components are compiled at build time rather than compiled as runtime Javascript packages, they do not suffer from hydration delays or bundle size inflation."
    ]
  },
  {
    id: "layout-system",
    group: "Application Architecture",
    title: "Layout System",
    description: "Layouts in Zoriqa enforce structure across pages. They define outer structural grids, navigation headers, and footers.",
    textBlocks: [
      "A layout block is declared using the `layout` keyword. Layouts must contain exactly one `slot` tag. When a page references a layout, its viewport content is dynamically injected into that slot.",
      "If a layout contains multiple slot declarations, or lacks a slot entirely, the compiler raises a compile-time structure error."
    ],
    examples: [
      {
        title: "Layout System Declaration",
        language: "zoriqa",
        code: `layout AppLayout:
  navbar "Zoriqa Studio" dark sticky

  view py-12:
    slot

  footer "© 2026 Zoriqa" dark`
      },
      {
        title: "Page Using Layout System",
        language: "zoriqa",
        code: `page Dashboard layout AppLayout:
  title "User Dashboard"
  h1 "Welcome Back" bold
  p "Manage your dashboard below."`
      }
    ]
  },
  {
    id: "spa-routing",
    group: "Application Architecture",
    title: "SPA Routing",
    description: "Zoriqa features file-system based routing that compiles pages into a single high-performance SPA.",
    textBlocks: [
      "The directory structure under `pages/` defines client-side routes. Dynamic variables are captured using brackets: `pages/users/[id].zq` compiles into `/users/:id` pathing.",
      "All page route mapping is generated statically and stored in `window.__ZORIQA_ROUTES__`. The SPA runtime automatically intercepts clicks on links containing `data-zoriqa-link` and utilizes `history.pushState` to transition pages instantly without reloading."
    ]
  },
  {
    id: "reactivity",
    group: "Reactivity & State",
    title: "Reactivity",
    description: "Zoriqa supports dynamic client-side interactivity through reactive variables, binding hooks, conditional statements, loops, and actions.",
    textBlocks: [
      "Reactivity in Zoriqa V1.2 is lightweight. When state variables are modified in response to event actions, the runtime update queue schedules a microtask to sync changed values to bound DOM nodes.",
      "This architecture avoids virtual DOM comparisons, targeting DOM updates directly via static bindings generated by the compiler."
    ],
    examples: [
      {
        title: "Reactivity Example",
        language: "zoriqa",
        code: `page CounterDemo:
  state count = 0

  view:
    h1 "Counter Demo"
    text count

    btn "Increment" primary:
      on click:
        count += 1

    if count > 5:
      alert "Count is high" warning`
      }
    ]
  },
  {
    id: "state-let",
    group: "Reactivity & State",
    title: "State and Let",
    description: "Variables in Zoriqa pages are declared using either the `let` or `state` keyword, dictating their mutability and reactivity.",
    textBlocks: [
      "Use `let` for constant references, static assets, configuration parameters, or read-only text expressions. Using `let` avoids runtime memory registers.",
      "Use `state` for dynamic data that responds to clicks, typing, API fetches, or user selections. The compiler registers `state` variables inside the reactive observer queue."
    ],
    examples: [
      {
        title: "State and Let Bindings",
        language: "zoriqa",
        code: `let appName = "Zoriqa Studio"
state username = "guest"

h1 appName
input bind username
p username`
      }
    ]
  },
  {
    id: "events-actions",
    group: "Reactivity & State",
    title: "Events and Actions",
    description: "Zoriqa links events to state modifications via actions and on-event declarations.",
    textBlocks: [
      "The `on` keyword attaches event listeners (such as click, input, keydown, submit) directly to components. Actions are defined using the `action` keyword, representing reusable state modification blocks.",
      "Actions can accept arguments and run JavaScript-compatible logic, which compiles down to functions inside the page script context."
    ],
    examples: [
      {
        title: "Events and Actions Example",
        language: "zoriqa",
        code: `state value = 10

action adjustBy amount:
  value = value + amount

btn "Add 5":
  on click:
    adjustBy(5)`
      }
    ]
  },
  {
    id: "reactive-loops",
    group: "Reactivity & State",
    title: "Reactive Loops",
    description: "Loops in Zoriqa compile to reactive node blocks that insert or delete DOM nodes as data arrays grow or shrink.",
    textBlocks: [
      "To loop over arrays, use the `for [item] in [array]` block expression. Within loop blocks, the compiler provides the implicit `$index` constant referencing the current iteration.",
      "Because arrays in `state` are wrapped in reactive proxies, mutating array items (e.g. using `push`, `pop`, or `splice`) automatically triggers the loop to update the rendered DOM nodes."
    ],
    examples: [
      {
        title: "Reactive Loop Example",
        language: "zoriqa",
        code: `state users = ["Alice", "Bob", "Charlie"]

list:
  for user in users:
    item:
      span $index
      span user`
      }
    ]
  },
  {
    id: "component-state",
    group: "Reactivity & State",
    title: "Component-Level State",
    description: "Custom components declared with the `component` keyword maintain isolated states that do not conflict when rendered multiple times on a page.",
    textBlocks: [
      "To keep component states separate, the compiler uses a deterministic namespacing pattern. When a component with local state is instantiated, the compiler prefixes its state variables with the component name and instance index.",
      "For example, a component named `Counter` with state `localCount` instantiated twice inside a `Dashboard` page compiles to distinct state registers: `Counter_dashboard_1_localCount` and `Counter_dashboard_2_localCount`."
    ],
    examples: [
      {
        title: "Component-Level State Isolated Instances",
        language: "zoriqa",
        code: `component Counter:
  state localCount = 0

  card:
    text localCount

    btn "Add":
      on click:
        localCount += 1

page Dashboard:
  Counter
  Counter`
      }
    ]
  },
  {
    id: "js-interop",
    group: "Reactivity & State",
    title: "JS Interoperability",
    description: "For complex browser API integrations, Zoriqa supports embedding direct JavaScript scripts inside page modules.",
    textBlocks: [
      "Use the `script:` block to write raw JavaScript code. Any variables, functions, or event listeners defined on the `window` object in a `script` block can be safely called from Zoriqa actions or event triggers.",
      "This is useful for integrating browser mechanisms (like Web Speech API, Geolocation, or navigator.clipboard) that are not natively represented inside Zoriqa's syntax."
    ],
    examples: [
      {
        title: "JS Interop Script Blocks",
        language: "zoriqa",
        code: `page Picker:
  state readout = "bg-blue-500"

  action copyText:
    window.doCopy(readout)

  btn "Copy":
    on click:
      copyText()

  script:
    "window.doCopy = function(val) {"
    "  navigator.clipboard.writeText(val);"
    "};"`
      }
    ]
  },
  {
    id: "error-codes",
    group: "Diagnostics & CLI",
    title: "Compiler Error Codes",
    description: "The Zoriqa compiler runs comprehensive static validation before asset generation, outputting structured error codes to aid debugging.",
    textBlocks: [
      "When compilation fails, Zoriqa provides clear terminal diagnostic codes (such as ZQ-E201, ZQ-E203) detailing the violation, the source line, and compilation solutions.",
      "This prevents runtime errors by catching logical errors (like assigning values to constants, event typos, or layout slot mismatches) during development."
    ],
    examples: [
      {
        title: "Syntax Assignment Let Error",
        language: "zoriqa",
        code: `let count = 0

btn "Add":
  on click:
    count += 1`
      }
    ]
  },
  {
    id: "cli-commands",
    group: "Diagnostics & CLI",
    title: "CLI Commands",
    description: "The `zoriqa-cli` provides commands to build projects, start dev servers, check code, and inspect the syntax tree.",
    textBlocks: [
      "The command-line tool `zq` (aliased to `zoriqa`) is the developer interface for building single files or full multi-page application projects.",
      "It supports build target configuration, watch modes, dev servers with hot-reload, and debug diagnostic commands to output compiler tokens or AST structures."
    ]
  },
  {
    id: "roadmap",
    group: "Diagnostics & CLI",
    title: "Roadmap",
    description: "Development roadmap outlining the compiler milestones and language enhancements.",
    textBlocks: [
      "V1.0 - Static Website Compiler: Basic layout templates, JIT CSS compiler, CLI toolchain.",
      "V1.1 - SPA Compiler: File-system based page routing, state records mapping, history routing navigation.",
      "V1.2 - Reactive Language Layer: state & let variables, binding hooks, conditional rendering, list loops, event listeners.",
      "V1.3 - Package / Module System: Import/export code modules, share third-party layouts and custom components.",
      "V1.4 - Runtime Optimization: Direct compilation to WASM bindings, reduced observer queue execution latency.",
      "V1.5 - Enterprise Docs & Ecosystem: Public documentation, interactive play sandbox, CLI templates catalog."
    ]
  }
];
