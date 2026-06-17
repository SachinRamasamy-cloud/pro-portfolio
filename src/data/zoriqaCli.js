export const zoriqaCli = [
  {
    command: "zoriqa build app.zq --out dist",
    name: "Build Single File",
    description: "Compiles a single entrypoint Zoriqa page file into static HTML, optimized JIT CSS, and observer-binding JS scripts in the output folder.",
    arguments: [
      { name: "app.zq", desc: "The source entrypoint file path" },
      { name: "--out [dir]", desc: "Destination folder for output assets (default: './dist')" }
    ],
    output: "Creates 'dist/index.html', 'dist/zoriqa.css', and 'dist/zoriqa.runtime.js'."
  },
  {
    command: "zoriqa build --pages pages --out dist",
    name: "Build Page Directory",
    description: "Compiles an entire folder of page specifications (including index and dynamic parameters pages) into a fully-configured SPA application.",
    arguments: [
      { name: "--pages [dir]", desc: "The folder containing page templates to traverse (e.g. './pages')" },
      { name: "--out [dir]", desc: "Destination folder for SPA build bundle" }
    ],
    output: "Generates multi-route SPA index.html, matching bundle scripts, assets, and window routing tables."
  },
  {
    command: "zoriqa dev app.zq --out dist --port 3000",
    name: "Development Dev Server",
    description: "Launches a local development server with file-watcher capability, auto-compiling changes and pushing updates instantly to active viewports.",
    arguments: [
      { name: "app.zq", desc: "The source target file to watch" },
      { name: "--port [number]", desc: "Server binding port (default: 3000)" },
      { name: "--host", desc: "Exposes server to network boundaries" }
    ],
    output: "Launches localhost:3000 server with real-time dev reload websocket synchronization."
  },
  {
    command: "zoriqa check app.zq",
    name: "Semantic Checks",
    description: "Performs layout structural validations, AST scans, variable scoping diagnostics, and JIT CSS utility spelling lookups without writing output files.",
    arguments: [
      { name: "app.zq", desc: "Target source file to check" }
    ],
    output: "Prints validation status or diagnostic error codes (e.g. ZQ-E203) directly to standard terminal error streams."
  },
  {
    command: "zoriqa tokens app.zq",
    name: "Inspect Lexer Tokens",
    description: "Prints the structural text token stream parsed by the compiler, illustrating token positions, types, literals, and indentation intervals.",
    arguments: [
      { name: "app.zq", desc: "Target source file to tokenize" }
    ],
    output: "Outputs tabular JSON token array containing values and syntax types (indentation, string, keyword, operator)."
  },
  {
    command: "zoriqa ast app.zq",
    name: "Inspect Abstract Syntax Tree",
    description: "Dumps the generated Abstract Syntax Tree (AST) representing the structure of pages, elements, state variables, layouts, and reactive nodes.",
    arguments: [
      { name: "app.zq", desc: "Target source file to compile" }
    ],
    output: "Outputs a structural JSON representation of AST nodes, properties, flags, and parent-child hierarchies."
  }
];
