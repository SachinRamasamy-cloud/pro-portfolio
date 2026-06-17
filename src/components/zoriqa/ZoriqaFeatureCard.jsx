export default function ZoriqaFeatureCard({ title, desc }) {
  return (
    <div className="rounded-lg border border-border bg-white p-4 shadow-sm hover:border-accent/40 transition-colors">
      <h4 className="text-xs font-bold text-text-primary flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        {title}
      </h4>
      <p className="mt-1 text-xs text-text-secondary leading-relaxed">
        {desc}
      </p>
    </div>
  )
}
