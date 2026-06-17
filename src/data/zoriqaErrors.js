export const zoriqaErrors = [
  {
    code: "ZQ-E201",
    name: "Unknown Variable",
    description: "Referencing a variable that has not been declared inside the page, component scope, or parent context.",
    badCode: `page Dashboard:
  view:
    p userName # userName is not declared anywhere!`,
    goodCode: `page Dashboard:
  let userName = "Sachin R"
  view:
    p userName`,
    resolution: "Ensure you declare the variable using `let` or `state` before referencing it inside your elements, texts, or actions."
  },
  {
    code: "ZQ-E202",
    name: "Duplicate Variable/Action",
    description: "Declaring a state, constant, or action namespace that has already been registered in the current block scope.",
    badCode: `page Dashboard:
  state count = 0
  let count = 10 # Error: Duplicate name "count"`,
    goodCode: `page Dashboard:
  state count = 0
  let maxLimit = 10`,
    resolution: "Rename the duplicate variable or action so that every identifier within the scope is unique."
  },
  {
    code: "ZQ-E203",
    name: "Assignment to Let",
    description: "Attempting to re-assign or mutate a constant variable declared with `let`.",
    badCode: `page Demo:
  let titleText = "Hello"

  view:
    btn "Update":
      on click:
        titleText = "Goodbye" # Error: Cannot re-assign constant 'titleText'`,
    goodCode: `page Demo:
  state titleText = "Hello"

  view:
    btn "Update":
      on click:
        titleText = "Goodbye"`,
    resolution: "If a variable needs to be reassigned during the lifecycle of the page, declare it using the `state` keyword instead of `let`."
  },
  {
    code: "ZQ-E204",
    name: "Invalid Event Name",
    description: "Listening for an event trigger name that is not supported by standard DOM interfaces or Zoriqa event hooks.",
    badCode: `btn "Save":
  on clickRight: # Error: Unknown event 'clickRight'
    saveData()`,
    goodCode: `btn "Save":
  on click:
    saveData()`,
    resolution: "Verify the event name is valid. Zoriqa supports click, input, change, submit, keydown, keyup, and load. Custom events must be prefixed or set up via JS Interop."
  },
  {
    code: "ZQ-E205",
    name: "Unknown Action",
    description: "Triggering a function call on an event action that has not been registered in the compilation scope.",
    badCode: `btn "Trigger":
  on click:
    fetchUsers() # Error: Action 'fetchUsers' is not defined`,
    goodCode: `page Dashboard:
  action fetchUsers:
    window.runFetch()

  view:
    btn "Trigger":
      on click:
        fetchUsers()`,
    resolution: "Define the action using the `action` keyword prior to invoking it inside event callbacks."
  },
  {
    code: "ZQ-E207",
    name: "State Outside Component/Page",
    description: "Declaring a `state` definition inside a nested markup block or layout wrapper that does not establish a variable namespace.",
    badCode: `layout MainLayout:
  state sidebarOpen = true # Error: Layouts cannot hold state variables

  view:
    slot`,
    goodCode: `page Dashboard layout MainLayout:
  state sidebarOpen = true # Correct: Pages hold namespace variables

  view:
    p "Dashboard content"`,
    resolution: "Move state definitions to the root of a `page` or `component` block. Layouts must contain structural design tokens only."
  },
  {
    code: "ZQ-E208",
    name: "Binding Target Not State",
    description: "Binding an input element's text channel to a constant `let` variable or an action symbol, which is read-only.",
    badCode: `let searchPlaceholder = "Search..."
input bind searchPlaceholder # Error: Can only bind inputs to state, not let`,
    goodCode: `state searchQuery = ""
input bind searchQuery placeholder="Search..."`,
    resolution: "Two-way input bindings (`input bind [variable]`) require a mutable state target. Declare the target variable using the `state` keyword."
  }
];
