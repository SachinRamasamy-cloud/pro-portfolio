import { Link } from 'react-router-dom'
import PageSeo from '../components/PageSeo'

export default function NotFoundPage() {
  return (
    <>
      <PageSeo
        title="Page Not Found | Sachin Portfolio"
        description="The requested page could not be found. Use site navigation to continue browsing the portfolio."
        path="/404"
        robots="noindex,follow"
      />
      <section className="px-6 py-24 md:px-12">
        <div className="mx-auto max-w-3xl rounded-xl border border-border bg-surface p-8 text-center md:p-12">
          <p className="text-sm uppercase tracking-[0.2em] text-accent">404</p>
          <h1 className="mt-3 font-display text-5xl text-text-primary">Page Not Found</h1>
          <p className="mt-4 text-text-secondary">We couldn't find the page you were looking for. Try returning home or using the navigation.</p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link to="/" className="btn-primary">
              <i className="fa-solid fa-house mr-2" aria-hidden="true" />
              Back To Home
            </Link>
            <Link to="/contact" className="btn-ghost">
              Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
