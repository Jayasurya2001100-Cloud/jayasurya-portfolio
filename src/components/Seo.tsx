import { Helmet } from 'react-helmet-async'; import { site } from '../data/siteConfig'
export default function Seo({ title, desc, path }: { title: string; desc: string; path: string }) {
  const t = title === site.name ? `${site.name} — AI Engineer | Generative AI | Agentic AI` : `${title} | ${site.name}`, u = site.url + path
  const ld = { '@context': 'https://schema.org', '@type': 'Person', name: site.name, url: site.url, jobTitle: 'AI Engineer', email: site.email, sameAs: [site.social.sessionize] }
  return <Helmet><title>{t}</title><meta name="description" content={desc} /><link rel="canonical" href={u} />
    <meta property="og:title" content={t} /><meta property="og:description" content={desc} /><meta property="og:url" content={u} /><meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">{JSON.stringify(ld)}</script></Helmet>
}
