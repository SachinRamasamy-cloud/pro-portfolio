import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="px-6 py-24 md:px-12">
      <div className="mx-auto max-w-3xl rounded-xl border border-border bg-surface p-8 text-center md:p-12">
        <p className="text-sm uppercase tracking-[0.2em] text-accent">404</p>
        <h1 className="mt-3 font-display text-5xl text-text-primary">Page Not Found</h1>
        <p className="mt-4 text-text-secondary">The page you requested does not exist. Use the navigation to continue browsing.</p>
        <Link to="/" className="btn-primary mt-8">
          <i className="fa-solid fa-house mr-2" aria-hidden="true" />
          Back To Home
        </Link>
      </div>
    </section>
  )
}
