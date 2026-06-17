Below is the **end-to-end implementation plan** for adding a full **Zoriqa documentation website section** inside your existing portfolio using **React + Tailwind**.

Goal:

```txt id="h29jgp"
Portfolio Navbar → Zoriqa highlighted → Zoriqa landing/docs page
Left sidebar → options/categories
Right content → explanation + code examples + tables + component previews
Style → same portfolio theme and font
```

---

# 1. Final Website Structure

Add one main portfolio route:

```txt id="kxm2el"
/zoriqa
```

Inside that page, create a documentation-style layout like Tailwind CSS docs:

```txt id="45b9zr"
Top Navbar
  └── Zoriqa nav item highlighted

Main Zoriqa Page
  ├── Left Sidebar
  │   ├── Overview
  │   ├── Syntax
  │   ├── Compiler Pipeline
  │   ├── Styling / JIT CSS
  │   ├── Layout System
  │   ├── Components
  │   ├── Reactivity
  │   ├── SPA Routing
  │   ├── CLI
  │   └── Error Codes
  │
  └── Right Content Area
      ├── Section title
      ├── Explanation
      ├── Feature cards
      ├── Tables
      ├── Code examples
      ├── Output preview
      └── Copy button
```

Zoriqa has enough content for a real docs-style page because the manual already includes syntax rules, native tags, JIT utilities, design components, layouts, SPA routing, reactivity, CLI commands, and validation errors. 

---

# 2. Recommended Route Plan

Use your existing portfolio router.

Example:

```tsx id="gwyimh"
// App.jsx / App.tsx

<Route path="/" element={<Home />} />
<Route path="/projects" element={<Projects />} />
<Route path="/zoriqa" element={<ZoriqaDocs />} />
```

Navbar active logic:

```tsx id="hfsqnv"
const isZoriqaActive = location.pathname.startsWith("/zoriqa");
```

Navbar item:

```tsx id="ozvntl"
<NavLink
  to="/zoriqa"
  className={isZoriqaActive ? "active-zoriqa-link" : "normal-link"}
>
  Zoriqa
</NavLink>
```

---

# 3. Folder Structure

Use this structure:

```txt id="wil3er"
src/
│
├── pages/
│   └── ZoriqaDocs.jsx
│
├── components/
│   └── zoriqa/
│       ├── ZoriqaHero.jsx
│       ├── ZoriqaSidebar.jsx
│       ├── ZoriqaSection.jsx
│       ├── ZoriqaFeatureCard.jsx
│       ├── CodeBlock.jsx
│       ├── ComponentPreview.jsx
│       ├── UtilityTable.jsx
│       ├── ComponentTable.jsx
│       └── ErrorCodeTable.jsx
│
├── data/
│   └── zoriqaDocs.js
│
└── styles/
    └── zoriqa-docs.css
```

Best practice:

```txt id="dgivla"
Do not hard-code all content inside React components.
Keep documentation content in data/zoriqaDocs.js.
```

---

# 4. Main Page Layout

`ZoriqaDocs.jsx` should be simple:

```tsx id="vbxm0y"
import ZoriqaHero from "../components/zoriqa/ZoriqaHero";
import ZoriqaSidebar from "../components/zoriqa/ZoriqaSidebar";
import ZoriqaSection from "../components/zoriqa/ZoriqaSection";
import { zoriqaDocs } from "../data/zoriqaDocs";

export default function ZoriqaDocs() {
  return (
    <main className="min-h-screen bg-[var(--page-bg)] text-[var(--text-main)]">
      <ZoriqaHero />

      <div className="mx-auto flex max-w-7xl gap-8 px-6 py-10">
        <ZoriqaSidebar sections={zoriqaDocs} />

        <div className="min-w-0 flex-1 space-y-16">
          {zoriqaDocs.map((section) => (
            <ZoriqaSection key={section.id} section={section} />
          ))}
        </div>
      </div>
    </main>
  );
}
```

---

# 5. Left Sidebar Plan

Sidebar groups:

```txt id="s28gyl"
Getting Started
  Overview
  Why Zoriqa
  Installation
  First Page

Language
  Syntax
  Variables
  State
  Actions
  Events
  Conditionals
  Loops

Compiler
  Compiler Pipeline
  AST
  Validation
  JIT CSS
  Output Files

Design System
  Native Tags
  Components
  Tones
  Variants
  Style Blocks
  Utility Classes

Application
  Layouts
  SPA Routing
  User Components
  JS Interop
  CLI
  Error Codes
```

Sidebar behavior:

```txt id="odurr8"
1. Sticky on desktop
2. Collapsible on mobile
3. Highlight active section while scrolling
4. Smooth scroll on click
5. Search/filter option later
```

---

# 6. Content Sections to Add

## Section 1 — Zoriqa Overview

Show:

```txt id="pigp3q"
Zoriqa is a frontend language for building websites and SPAs.
It combines language syntax, compiler, design system, JIT CSS, routing, and reactivity.
```

Cards:

```txt id="pp3u74"
.zq language
Rust compiler
JIT CSS
SPA router
Reactive runtime
27 components
```

Stats:

```txt id="lwbnmy"
File extension: .zq
Compiler: zoriqa
CLI alias: zq
CSS output: zoriqa.css
Component count: 27
Current version target: V1.2
```

---

## Section 2 — Syntax

Your manual supports both indentation-based and brace-based syntax. 

Show both:

```zq id="dpn6pd"
page Home:
  title "Zoriqa Home"

  view:
    h1 "Welcome" bold primary
    p "This is indentation-based markup." muted
```

```zq id="rq4xvm"
page Home {
  title "Zoriqa Home"

  view {
    h1 "Welcome" bold primary
    p "This is brace-based markup." muted
  }
}
```

Also show syntax anatomy:

```txt id="g15pp7"
tag_or_component [arguments] [properties] [flags] [: children]
```

---

## Section 3 — Compiler Pipeline

Show this as a visual horizontal flow:

```txt id="pgsbf0"
.zq File
  ↓
Lexer
  ↓
Parser
  ↓
AST
  ↓
Validation
  ↓
Design Kit Transform
  ↓
JIT CSS
  ↓
HTML + CSS + app.js
```

Add explanation:

```txt id="m8wx8n"
The compiler converts Zoriqa source into optimized HTML, CSS, and optional SPA/runtime JavaScript.
```

---

## Section 4 — Native Tags

Show table:

```txt id="x4610o"
Zoriqa Tag     HTML Output
view           main.zq-view
row            div.zq-row
column         div.zq-column
card           div.zq-card
btn            button.zq-button
link           a.zq-link
input          input.zq-input
list           ul.zq-list
item           li.zq-item
```

Your manual already maps native tags like `view`, `row`, `column`, `card`, `btn`, `link`, `input`, `list`, `item`, and `slot` into their HTML output roles. 

---

## Section 5 — JIT CSS Utilities

Show utility categories:

```txt id="4b878u"
Colors
Spacing
Grid
Flexbox
Width / Height
Borders
Radius
Shadows
Typography
Position
Opacity
Transforms
```

Show spacing numbers:

```txt id="tlpojj"
0  = 0px
1  = 4px
2  = 8px
3  = 12px
4  = 16px
5  = 20px
6  = 24px
8  = 32px
10 = 40px
12 = 48px
16 = 64px
20 = 80px
24 = 96px
32 = 128px
```

Show color palette:
Zoriqa supports **22 color hues** natively resolved into styling attributes:
* **Slate & Grays**: `slate`, `gray`, `zinc`, `neutral`, `stone`
* **Warm Colors**: `red`, `orange`, `amber`, `yellow`
* **Cool Colors**: `lime`, `green`, `emerald`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `fuchsia`, `pink`, `rose`

```txt id="oicr0v"
slate, gray, zinc, neutral, stone, red, orange, amber, yellow, lime, green, emerald, teal, cyan, sky, blue, indigo, violet, purple, fuchsia, pink, rose
```

Show shade scale (Note: shade `150` is NOT valid in the color database):

```txt id="hsdgz2"
50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950
```

### Color Class Syntax & Definitions

Color classes are generated dynamically by prefixing the color hues and shades.

* **Background Colors**: `bg-[hue]-[shade]` (e.g. `bg-blue-600`)
  * Absolute colors: `bg-white`, `bg-black`, `bg-transparent`
* **Text Colors**: `text-[hue]-[shade]` (e.g. `text-gray-800`)
  * Absolute colors: `text-white`, `text-black`, `text-inherit`
* **Border Colors**: `border-[hue]-[shade]` (e.g. `border-gray-200`)
  * Absolute colors: `border-white`, `border-black`
* **Opacity Suffixed Colors**: `[bg|text|border]-[hue]-[shade]/[val]`
  * Divides the shade by the specified percentage (e.g. `bg-blue-500/10` compiles to `rgba(59, 130, 246, 0.1)`)
* **Gradient Backgrounds**: `bg-gradient-[dir]` (where `[dir]` can be `to-r`, `to-l`, `to-t`, `to-b`)
* **Gradient Color Stops**: `from-[hue]-[shade]`, `via-[hue]-[shade]`, `to-[hue]-[shade]` (supports opacity suffix)
* **Shadow Colors**: `shadow-[hue]-[shade]` (e.g. `shadow-indigo-500/25` to configure custom box shadow colors)


The JIT CSS section should explain that Zoriqa generates only the utilities used in the project and validates unknown utilities with spelling suggestions. 

Example:

```zq id="g6f9b5"
card p-6 bg-blue-600 text-white rounded-xl shadow-lg:
  h2 "Fast Styling"
  p "Only used utilities are generated."
```

---

## Section 6 — Theme, Tones, and Variants

Show tone options:

```txt id="a1nesw"
primary
success
warning
danger / error
info
neutral / gray
```

Show variant options:

```txt id="to4vrb"
solid
soft
outline
dark
light
minimal
```

Show state flags:

```txt id="4yybgk"
sticky
popular
disabled
loading
shadow
```

Example:

```zq id="sjocua"
alert "Saved successfully" success soft
badge "Beta" warning outline
pricing-card "Pro" "$29/mo" popular
```

---

## Section 7 — Built-in Components

You need to show all **27 components**.

Group them like this:

```txt id="e1u1zb"
Navigation & Layout
  navbar
  footer
  sidebar
  tabs
  modal

Content
  hero
  timeline
  faq
  gallery
  testimonial

Cards & Business
  stat-card
  feature-card
  profile-card
  pricing-card
  dashboard-card

Feedback
  alert
  badge

Forms & Controls
  btn-group
  search-bar
  file-drop
  otp-input
  checkbox
  radio
  switch
  range
  helper-text
  field
```

The manual lists these as the Tier 2 component library and explains that importing `zoriqa/ui` registers components that transform into primitive HTML at the AST level. 

For each component page/card, show:

```txt id="p9luz2"
Component name
Purpose
Syntax
Allowed tones
Allowed variants
Allowed children
Example code
Generated behavior
```

Example card:

```zq id="chb2qe"
hero "Supercharge Web Development" subtitle "A compilable design system with zero runtime bloat." action "Read the Docs" to "/docs" primary
```


---

## Section 8 — Layout System

Show:

```zq id="t6a49j"
layout AppLayout:
  navbar "Zoriqa Studio" dark sticky

  view py-12:
    slot

  footer "© 2026 Zoriqa" dark
```

Then:

```zq id="wotahh"
page Dashboard layout AppLayout:
  title "User Dashboard"
  h1 "Welcome Back" bold
  p "Manage your dashboard below."
```

Explain:

```txt id="6rpoow"
A layout must contain exactly one slot.
The page content is injected into that slot.
```

The manual states that layout blocks require exactly one `slot`; missing or multiple slots trigger compile-time errors. 

---

## Section 9 — SPA Routing

Show route table:

```txt id="qj8zog"
pages/index.zq                 /
pages/about.zq                 /about
pages/settings/index.zq        /settings
pages/users/[id].zq            /users/:id
pages/users/[id]/profile.zq    /users/:id/profile
```

Show explanation:

```txt id="xlwh4e"
Zoriqa compiles pages into a client-side SPA.
Routes are stored in window.__ZORIQA_ROUTES__.
Links use data-zoriqa-link.
Navigation uses history.pushState.
```

The uploaded manual describes file-based routing, dynamic `[id]` routes, `window.__ZORIQA_ROUTES__`, `data-zoriqa-link`, and `history.pushState` SPA navigation. 

---

## Section 10 — Reactivity

This is the most important section because this is what makes Zoriqa look like a real language.

Show:

```txt id="yvp5i3"
state
let
text binding
input binding
if / else
for
on events
actions
component-level state
JS interoperability
```

Example:

```zq id="koj9wk"
page CounterDemo:
  state count = 0

  view:
    h1 "Counter Demo"
    text count

    btn "Increment" primary:
      on click:
        count += 1

    if count > 5:
      alert "Count is high" warning
```

The manual says V1.2 introduces a Reactive Language Layer with `state`, `let`, text binding, two-way input binding, conditionals, loops, events, actions, component-level state namespacing, JS interop, and validation rules. 

---

## Section 11 — State and Let

Show comparison table:

```txt id="8vw1lk"
Feature     let        state
Mutable     No         Yes
Reactive    No         Yes
Use case    constants  UI state
Can bind    text       text/input
```

Example:

```zq id="u005jk"
let appName = "Zoriqa Studio"
state username = "guest"

h1 appName
input bind username
p username
```

---

## Section 12 — Events and Actions

Show:

```zq id="u4b186"
state value = 10

action adjustBy amount:
  value = value + amount

btn "Add 5":
  on click:
    adjustBy(5)
```

Supported events:

```txt id="amc2xs"
click
input
change
submit
keydown
keyup
load
```

---

## Section 13 — Reactive Loops

Show:

```zq id="kiv7k6"
state users = ["Alice", "Bob", "Charlie"]

list:
  for user in users:
    item:
      span $index
      span user
```

Explain:

```txt id="9df89t"
$index gives the current loop index.
The loop renders each array item.
```

---

## Section 14 — Component-Level State

Show this example:

```zq id="ggqxq5"
component Counter:
  state localCount = 0

  card:
    text localCount

    btn "Add":
      on click:
        localCount += 1

page Dashboard:
  Counter
  Counter
```

Explain generated state:

```txt id="gq2g72"
Counter_dashboard_1_localCount
Counter_dashboard_2_localCount
```

This is important to show because it proves multiple component instances do not share state. The manual explains this deterministic namespace pattern. 

---

## Section 15 — JS Interoperability

Show:

```zq id="fc9hr5"
page Picker:
  state readout = "bg-blue-500"

  action copyText:
    window.doCopy(readout)

  btn "Copy":
    on click:
      copyText()

  script:
    "window.doCopy = function(val) {"
    "  navigator.clipboard.writeText(val);"
    "};"
```

Explain:

```txt id="h9qw2g"
For complex browser APIs, define helpers on window inside script: blocks.
Then call them from Zoriqa actions.
```

---

## Section 16 — Error Codes

Show table:

```txt id="8sw83s"
ZQ-E201  Unknown Variable
ZQ-E202  Duplicate Variable/Action
ZQ-E203  Assignment to Let
ZQ-E204  Invalid Event Name
ZQ-E205  Unknown Action
ZQ-E207  State Outside Component/Page
ZQ-E208  Binding Target Not State
```

Add example:

```zq id="k04dex"
let count = 0

btn "Add":
  on click:
    count += 1
```

Expected error:

```txt id="qrlyx9"
ZQ-E203 Assignment to Let
```

Your manual already defines these semantic validation errors for variables, expressions, events, actions, and bindings. 

---

## Section 17 — CLI Commands

Show command cards:

```bash id="n3b1x8"
zoriqa build app.zq --out dist
```

```bash id="d1u6ez"
zoriqa build --pages pages --out dist
```

```bash id="d6yeh3"
zoriqa dev app.zq --out dist --port 3000
```

```bash id="p14ce6"
zoriqa check app.zq
```

```bash id="spmnjk"
zoriqa tokens app.zq
```

```bash id="eblc27"
zoriqa ast app.zq
```

The CLI section in your manual includes build, dev, check, tokens, and ast commands for single-file and pages-directory workflows. 

---

# 7. Data Model for Documentation

Create `data/zoriqaDocs.js`.

Example:

```js id="qcegh3"
export const zoriqaDocs = [
  {
    id: "overview",
    group: "Getting Started",
    title: "Overview",
    description:
      "Zoriqa is a frontend language for websites and SPAs with built-in design, routing, styling, and reactivity.",
    stats: [
      { label: "File Extension", value: ".zq" },
      { label: "Compiler", value: "zoriqa" },
      { label: "Components", value: "27" },
      { label: "Runtime", value: "zoriqa.runtime.js" },
    ],
    examples: [
      {
        title: "Simple Page",
        language: "zoriqa",
        code: `page Home:
  title "Zoriqa Home"

  view:
    hero "Welcome to Zoriqa" primary
    p "Build websites with simple syntax."`,
      },
    ],
  },
];
```

Use same structure for all sections.

---

# 8. Component Data Model

Create:

```txt id="hk0qd2"
data/zoriqaComponents.js
```

Example:

```js id="m930eg"
export const zoriqaComponents = [
  {
    name: "navbar",
    category: "Navigation & Layout",
    syntax: `navbar "BrandName"`,
    tones: true,
    variants: true,
    description: "Creates a responsive navigation bar.",
    example: `navbar "Zoriqa Studio" dark sticky:
  row gap-medium:
    link "Features" to "/features"
    link "Pricing" to "/pricing"
    btn "Sign Up" to "/signup" primary`,
  },
  {
    name: "hero",
    category: "Content",
    syntax: `hero "Main Heading"`,
    tones: true,
    variants: true,
    description: "Creates a landing hero section.",
    example: `hero "Supercharge Web Development" subtitle "A compilable design system with zero runtime bloat." action "Read the Docs" to "/docs" primary`,
  },
];
```

---

# 9. Utility Data Model

Create:

```txt id="pmnxhd"
data/zoriqaUtilities.js
```

Example:

```js id="l127yo"
export const spacingScale = [
  ["0", "0px"],
  ["1", "4px"],
  ["2", "8px"],
  ["3", "12px"],
  ["4", "16px"],
  ["5", "20px"],
  ["6", "24px"],
  ["8", "32px"],
  ["10", "40px"],
  ["12", "48px"],
  ["16", "64px"],
  ["20", "80px"],
  ["24", "96px"],
  ["32", "128px"],
];

export const colorHues = [
  "slate",
  "gray",
  "zinc",
  "neutral",
  "stone",
  "red",
  "orange",
  "amber",
  "yellow",
  "lime",
  "green",
  "emerald",
  "teal",
  "cyan",
  "sky",
  "blue",
  "indigo",
  "violet",
  "purple",
  "fuchsia",
  "pink",
  "rose"
];

export const shadeScale = [
  "50",
  "100",
  "200",
  "300",
  "400",
  "500",
  "600",
  "700",
  "800",
  "900",
  "950"
];

```

---

# 10. UI Design Plan

Since you want to maintain your existing portfolio theme and font, use your current tokens.

Recommended Tailwind style pattern:

```txt id="qnzbzc"
Background: existing portfolio background
Card: existing card/glass style
Text: existing heading/body font
Accent: Zoriqa highlighted color
Code block: dark terminal style
Border: subtle theme border
```

Zoriqa docs should feel like your portfolio, not a separate website.

Use these UI blocks:

```txt id="gqqwif"
Hero banner
Feature stat cards
Sticky sidebar
Docs content cards
Code examples
Copy button
Tables
Component grid
Utility reference tables
Error code cards
CLI command cards
```

---

# 11. CodeBlock Component

Need:

```txt id="5lxzy9"
Syntax label
Copy button
Code area
Optional output preview
```

Example:

```tsx id="ydd53q"
export default function CodeBlock({ title, code, language = "zoriqa" }) {
  const copyCode = async () => {
    await navigator.clipboard.writeText(code);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/40">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <span className="text-sm text-white/70">{title}</span>
        <button onClick={copyCode} className="text-xs text-primary">
          Copy
        </button>
      </div>

      <pre className="overflow-x-auto p-4 text-sm leading-7">
        <code>{code}</code>
      </pre>
    </div>
  );
}
```

---

# 12. Sidebar Component

```tsx id="qexm0f"
export default function ZoriqaSidebar({ sections }) {
  return (
    <aside className="hidden w-72 shrink-0 lg:block">
      <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-2xl border border-white/10 bg-white/5 p-4">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="block rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white"
          >
            {section.title}
          </a>
        ))}
      </div>
    </aside>
  );
}
```

---

# 13. Zoriqa Hero Section

Hero should show:

```txt id="3v6vsm"
Zoriqa
Frontend Language for Websites and SPAs
Built with Rust Compiler + JIT CSS + Reactive Runtime
```

Buttons:

```txt id="39p80s"
View Syntax
View Components
View Reactivity
GitHub
```

Stats:

```txt id="6gjzmt"
27 Components
7+ CLI Commands
2 Syntax Styles
Reactive Runtime
SPA Routing
```

---

# 14. Page Content Order

Build the page in this order:

```txt id="7m3iwh"
1. Hero
2. What is Zoriqa?
3. Language Syntax
4. Compiler Pipeline
5. Native Tags
6. JIT CSS Utilities
7. Theme / Tones / Variants
8. Built-in Components
9. Layout System
10. SPA Routing
11. Reactivity
12. State and Let
13. Events and Actions
14. Loops
15. Component State
16. JS Interop
17. Error Codes
18. CLI Commands
19. Roadmap
```

---

# 15. Roadmap Section

Show this at the bottom:

```txt id="8xz0ce"
V1.0 Static Website Compiler
V1.1 SPA Compiler
V1.2 Reactive Language Layer
V1.3 Package / Module System
V1.4 Better Runtime Optimizations
V1.5 Public Docs + Examples
```

---

# 16. Development Phases

## Phase 1 — Create route and navbar

```txt id="uw1shu"
1. Add /zoriqa route
2. Add Zoriqa navbar item
3. Highlight navbar item when route starts with /zoriqa
4. Create empty ZoriqaDocs page
```

---

## Phase 2 — Build docs layout

```txt id="hoah33"
1. Create hero
2. Create sticky left sidebar
3. Create right content container
4. Add section scrolling
5. Add mobile sidebar drawer
```

---

## Phase 3 — Add content data

```txt id="l04fug"
1. Create zoriqaDocs.js
2. Create zoriqaComponents.js
3. Create zoriqaUtilities.js
4. Create zoriqaErrors.js
5. Create zoriqaCli.js
```

---

## Phase 4 — Add reusable UI components

```txt id="w6f2wo"
1. CodeBlock
2. FeatureCard
3. StatCard
4. DocsTable
5. ComponentCard
6. UtilityTable
7. ErrorCodeCard
8. CliCommandCard
```

---

## Phase 5 — Fill full documentation content

```txt id="hqz4am"
1. Syntax examples
2. Compiler pipeline
3. Native tags table
4. JIT CSS numbers and colors
5. All 27 components
6. Layout examples
7. SPA routing examples
8. Reactivity examples
9. Error codes
10. CLI commands
```

---

## Phase 6 — Polish UI

```txt id="odn7xb"
1. Match portfolio theme
2. Match portfolio font
3. Add scroll active highlight
4. Add copy-to-clipboard
5. Add responsive mobile layout
6. Add smooth section transitions
7. Add code block styling
```

---

## Phase 7 — Final quality check

```txt id="ef94b8"
1. Check desktop layout
2. Check mobile layout
3. Check navbar highlight
4. Check sidebar click navigation
5. Check copy code button
6. Check all examples render correctly
7. Check SEO title and meta description
8. Check no content overflow
```

---

# Final Build Target

Your final Zoriqa portfolio page should feel like:

```txt id="m1sxdy"
Tailwind CSS docs-style documentation
+
Portfolio project showcase
+
Language reference manual
+
Interactive code example gallery
```

Final result:

```txt id="2jp20l"
Navbar highlights Zoriqa
Left sidebar lists every option
Right side shows details and examples
All 27 components are documented
All utilities, colors, spacing numbers are shown
Reactivity examples are shown
CLI commands are shown
Compiler pipeline is shown
Theme/font matches your portfolio
```

This will make Zoriqa look like a serious frontend language project, not just a small portfolio item.
