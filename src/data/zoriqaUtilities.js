export const spacingScale = [
  { value: "0", pixels: "0px", description: "Zero spacing" },
  { value: "1", pixels: "4px", description: "Extra extra small spacing" },
  { value: "2", pixels: "8px", description: "Extra small spacing" },
  { value: "3", pixels: "12px", description: "Small spacing" },
  { value: "4", pixels: "16px", description: "Medium-small spacing" },
  { value: "5", pixels: "20px", description: "Medium spacing" },
  { value: "6", pixels: "24px", description: "Medium-large spacing" },
  { value: "8", pixels: "32px", description: "Large spacing" },
  { value: "10", pixels: "40px", description: "Extra large spacing" },
  { value: "12", pixels: "48px", description: "Extra extra large spacing" },
  { value: "16", pixels: "64px", description: "Huge spacing" },
  { value: "20", pixels: "80px", description: "Very huge spacing" },
  { value: "24", pixels: "96px", description: "Extremely huge spacing" },
  { value: "32", pixels: "128px", description: "Maximum spacing limit" }
];

export const colorHues = [
  { hue: "slate", hex: "#64748b", desc: "Slate borders & styling tags" },
  { hue: "gray", hex: "#6b7280", desc: "Gray backgrounds & neutral borders" },
  { hue: "zinc", hex: "#71717a", desc: "Zinc UI controls & text lines" },
  { hue: "neutral", hex: "#737373", desc: "Neutral layouts & structures" },
  { hue: "stone", hex: "#78716c", desc: "Stone styling elements" },
  { hue: "red", hex: "#ef4444", desc: "Destructive operations, danger/errors" },
  { hue: "orange", hex: "#f97316", desc: "Alert notifications & indicators" },
  { hue: "amber", hex: "#f59e0b", desc: "Beta indicators & warning badges" },
  { hue: "yellow", hex: "#eab308", desc: "Warnings, highlights, & alerts" },
  { hue: "lime", hex: "#84cc16", desc: "Lime styling details" },
  { hue: "green", hex: "#22c55e", desc: "Success tags & confirmation signals" },
  { hue: "emerald", hex: "#10b981", desc: "Completed states & validation stars" },
  { hue: "teal", hex: "#14b8a6", desc: "Teal design accents" },
  { hue: "cyan", hex: "#06b6d4", desc: "Cyan info labels" },
  { hue: "sky", hex: "#0ea5e9", desc: "Sky highlights & link outlines" },
  { hue: "blue", hex: "#3b82f6", desc: "Primary actions & interactive buttons" },
  { hue: "indigo", hex: "#6366f1", desc: "Secondary branding & selected overlays" },
  { hue: "violet", hex: "#8b5cf6", desc: "Violet background styling tags" },
  { hue: "purple", hex: "#a855f7", desc: "Purple component highlights" },
  { hue: "fuchsia", hex: "#d946ef", desc: "Fuchsia accent triggers" },
  { hue: "pink", hex: "#ec4899", desc: "Pink warning overlays" },
  { hue: "rose", hex: "#f43f5e", desc: "Rose color actions & bad states" }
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

export const utilityCategories = [
  { name: "Colors", syntax: "bg-[hue]-[shade], text-[hue]-[shade], border-[hue]-[shade]" },
  { name: "Spacing", syntax: "p-[val], px-[val], py-[val], pt-[val], pb-[val], pl-[val], pr-[val], m-[val], mx-[val], my-[val]" },
  { name: "Grid", syntax: "grid, grid-cols-[1-12], gap-[val], col-span-[1-12]" },
  { name: "Flexbox", syntax: "flex, flex-row, flex-col, items-center, justify-between, flex-1, shrink-0" },
  { name: "Width / Height", syntax: "w-[val], w-full, h-[val], h-screen, max-w-[size], min-h-screen" },
  { name: "Borders", syntax: "border, border-[val], border-t-[val], border-dashed, border-transparent" },
  { name: "Radius", syntax: "rounded, rounded-none, rounded-sm, rounded-md, rounded-lg, rounded-xl, rounded-2xl, rounded-full" },
  { name: "Shadows", syntax: "shadow, shadow-sm, shadow-md, shadow-lg, shadow-xl, shadow-2xl, shadow-none" },
  { name: "Typography", syntax: "font-display, font-body, text-xs, text-sm, text-base, text-lg, text-xl, text-2xl, text-4xl, font-bold, text-center, italic, uppercase" },
  { name: "Position", syntax: "absolute, relative, fixed, sticky, top-[val], left-[val], z-[index]" },
  { name: "Opacity", syntax: "opacity-0, opacity-10, opacity-20, opacity-50, opacity-80, opacity-100" },
  { name: "Transforms", syntax: "scale-[val], hover:scale-[val], rotate-[deg], transition-all, duration-[ms]" }
];
