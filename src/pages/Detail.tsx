import { useParams, Link } from 'react-router-dom'; import Seo from '../components/Seo'
import { projects } from '../data/projects'; import { talks } from '../data/speaking'; import { publications } from '../data/publications'; import { posts } from '../data/blog'
export default function Detail({ kind }: { kind: string }) {
  const { slug } = useParams(); const path = `/${kind}/${slug}`
  if (kind === 'projects') { const p = projects.find(x => x.slug === slug); if (!p) return <Nf />
    return <main className="wrap"><Seo title={p.title} desc={p.summary} path={path} /><p className="mono">{p.category} · {p.status}</p><h1>{p.title}</h1><p>{p.summary}</p>
      <h2>Highlights</h2><ul>{p.highlights.map(h => <li key={h}>{h}</li>)}</ul><h2>Technologies</h2><p className="tags">{p.stack.map(s => <span key={s}>{s}</span>)}</p>
      <p className="muted">Full case study (problem, architecture, challenges, results) — add fields to this project in src/data/projects.ts. No client data is published.</p></main> }
  if (kind === 'speaking') { const t = talks.find(x => x.slug === slug); if (!t) return <Nf />
    return <main className="wrap"><Seo title={t.event} desc={t.title} path={path} /><p className="mono">{t.date} · {t.country}{t.track ? ' · ' + t.track + ' track' : ''}</p><h1>{t.title}</h1>
      <p><b>{t.event}</b><br />{t.venue} · {t.role}</p><p>{t.topic}</p>
      {t.images && <div className="grid">{t.images.map((i, k) => <img key={i} src={i} loading="lazy" alt={`${t.event} photo ${k + 1}`} />)}</div>}</main> }
  if (kind === 'research') { const p = publications.find(x => x.slug === slug); if (!p) return <Nf />
    return <main className="wrap"><Seo title={p.title} desc={p.abstract} path={path} /><p className="mono">{p.venue} · {p.date}</p><h1>{p.title}</h1><p>{p.abstract}</p>
      <p className="muted">DOI / link: {p.doi || p.url || 'add once verified'}</p></main> }
  const a = posts.find(x => x.slug === slug); if (!a) return <Nf />
  return <main className="wrap"><Seo title={a.title} desc={a.title} path={path} /><p className="mono">{a.category} · {a.draft ? 'UNPUBLISHED DRAFT' : a.date}</p><h1>{a.title}</h1>{a.body.map((b, i) => <p key={i}>{b}</p>)}</main>
}
const Nf = () => <main className="wrap"><h1>Not found</h1><Link to="/">Home</Link></main>
