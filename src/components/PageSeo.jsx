import { Helmet } from 'react-helmet-async'

const SITE_URL = 'https://sachinrtech.vercel.app'

export default function PageSeo({ title, description, path = '/', robots = 'index,follow' }) {
  const normalizedPath = path === '/' ? '' : path
  const canonical = `${SITE_URL}${normalizedPath}`

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <link rel="canonical" href={canonical} />
    </Helmet>
  )
}
