import { useMemo, useState } from 'react'; import { Link, useParams } from 'react-router-dom'
import Seo from '../components/Seo'; import Arch from '../components/Arch'; import { projects, Project } from '../data/projects'
const dev = (import.meta as any).env?.DEV
const hue = (p: Project) => ({ '--hue': `hsl(${p.hue} 90% 60%)`, '--hue2': `hsl(${(p.hue + 60) % 360} 90% 62%)` } as React.CSSProperties)
function Art({ p }: { p: Project }) { // category-specific hero graphic
  const pts = Array.from({ length: 14 }, (_, i) => [30 + i * 26, 110 - Math.sin(i * .7 + p.hue) * 40 - i * 3])
  return <svg className="art" viewBox="0 0 400 220" aria-hidden>
    {p.viz === 'chart' && <><path d={'M' + pts.map(x => x.join(' ')).join('L')} className="ln" />{pts.map((x, i) => <rect key={i} x={x[0] - 6} y={x[1] + 40} width="12" height={Math.max(6, 170 - x[1] - 40)} rx="3" className="bar" />)}</>}
    {p.viz === 'net' && [0, 1, 2, 3].flatMap(c => [0, 1, 2, 3, 4].map(r => <g key={c + '' + r}>{c < 3 && [0, 1, 2, 3, 4].map(r2 => <line key={r2} x1={50 + c * 100} y1={30 + r * 40} x2={150 + c * 100} y2={30 + r2 * 40} className="ed" />)}<circle cx={50 + c * 100} cy={30 + r * 40} r="7" className="dot" /></g>))}
    {p.viz === 'flow' && [0, 1, 2, 3].map(i => <g key={i}><rect x={20 + i * 95} y={80 + (i % 2) * 30} width="70" height="46" rx="10" className="bx" />{i < 3 && <path d={`M${90 + i * 95} ${103 + (i % 2) * 30} L${115 + i * 95} ${103 + ((i + 1) % 2) * 30}`} className="ln" />}</g>)}</svg>
}
const Ph = ({ n }: { n: string }) => dev ? <p className="ph">Details to be confirmed — add “{n}” in data/projects.ts</p> : null
const Sec = ({ t, n, children }: { t: string; n: number; children: React.ReactNode }) => <section className="cs"><h2><span className="mono">{String(n).padStart(2, '0')}</span> {t}</h2>{children}</section>

export function ProjectsIndex() {
  const [q, setQ] = useState(''), [cat, setCat] = useState('All')
  const cats = ['All', ...Array.from(new Set(projects.map(p => p.category)))]
  const list = useMemo(() => projects.filter(p => p.visibility === 'public' && (cat === 'All' || p.category === cat) && (p.title + p.stack.join(' ') + p.summary).toLowerCase().includes(q.toLowerCase())), [q, cat])
  return <main className="wrap"><Seo title="Projects" desc="Engineering case studies across Generative AI, Agentic Systems, Document Intelligence and Analytics." path="/projects" />
    <p className="mono">12 case studies</p><h1 className="grad">From Intelligent Systems to Enterprise Solutions.</h1>
    <p className="muted lead">A collection of engineering projects across Generative AI, Agentic Systems, Document Intelligence, Machine Learning, Data Analytics, Enterprise Search, and Intelligent Automation.</p>
    <div className="filters"><input placeholder="Search projects or technologies (e.g. FastAPI, Power BI)" value={q} onChange={e => setQ(e.target.value)} aria-label="Search" />
      <div className="chips">{cats.map(c => <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div></div>
    <div className="pgrid">{list.map(p => <Link key={p.slug} to={`/projects/${p.slug}`} className={'pc' + (p.featured ? ' feat' : '')} style={hue(p)}>
      <Art p={p} /><span className="mono">{p.projectType}{p.featured ? ' · Featured' : ''}</span><h3>{p.title}</h3><p className="muted">{p.tagline || p.summary}</p>
      <p className="tags">{p.stack.slice(0, 5).map(s => <span key={s}>{s}</span>)}</p></Link>)}{!list.length && <p>No matches.</p>}</div>
    <h2>Beyond the code</h2><img className="gal" src="/photos/ms-innovation-hub.png" alt="Group photo at the Microsoft Innovation Hub" loading="lazy" /></main>
}

export function ProjectDetail() {
  const { slug } = useParams(); const i = projects.findIndex(p => p.slug === slug), p = projects[i]
  if (!p) return <main className="wrap"><h1>Project not found</h1><Link to="/projects">All projects</Link></main>
  const prev = projects[(i + projects.length - 1) % projects.length], next = projects[(i + 1) % projects.length]
  const rel = (p.relatedProjects || []).map(s => projects.find(x => x.slug === s)).filter(Boolean) as Project[]
  const poc = p.projectType === 'Proof of concept'; let n = 0
  const list = (a?: string[]) => a?.length ? <ul>{a.map(x => <li key={x}>{x}</li>)}</ul> : null
  return <main style={hue(p)}><Seo title={p.title} desc={p.summary} path={`/projects/${p.slug}`} />
    <header className="phero"><div className="wrap"><Link to="/projects" className="mono">← All projects</Link><p className="mono">{p.category} · {p.projectType}</p><h1>{p.title}</h1>
      <p className="lead">{p.tagline || p.summary}</p>{poc && <p className="poc">Proof of concept — not claimed as production-ready.</p>}<Art p={p} /></div></header>
    <div className="wrap">
      {p.metrics && <div className="metrics">{p.metrics.map(([k, v]) => <div key={k}><b>{v}</b><span>{k}</span></div>)}</div>}
      <Sec t="Business context" n={++n}>{p.businessContext ? <p>{p.businessContext}</p> : <Ph n="businessContext" />}</Sec>
      <div className="duo"><section className="prob"><h3>The problem</h3><p>{p.problemStatement || (dev ? 'Details to be confirmed' : '')}</p>{list(p.challenges)}</section>
        <section className="sol"><h3>The solution</h3><p>{p.solution}</p></section></div>
      {p.arch && <Sec t="Solution architecture" n={++n}><Arch p={p} /></Sec>}
      {p.workflow && <Sec t="End-to-end workflow" n={++n}><ol className="steps">{p.workflow.map(s => <li key={s}>{s}</li>)}</ol></Sec>}
      <Sec t="Technology stack" n={++n}><p className="tags">{p.stack.map(s => <span key={s}>{s}</span>)}</p></Sec>
      <Sec t="My engineering contribution" n={++n}><p>{p.role}</p>{list(p.contributions)}</Sec>
      <Sec t="Technical implementation" n={++n}><div className="impl">{p.implementationSections?.map(([h, t]) => <article key={h}><h3>{h}</h3><p>{t}</p></article>)}</div></Sec>
      {p.security && <Sec t="Security considerations" n={++n}>{list(p.security)}</Sec>}
      <Sec t="Results and impact" n={++n}>{list(p.outcomes) || <Ph n="outcomes" />}{p.verificationNotes && <p className="muted">{p.verificationNotes}</p>}</Sec>
      <Sec t="Lessons learned" n={++n}><Ph n="lessons" />{!dev && <p className="muted">Write-up in progress.</p>}</Sec>
      <Sec t="Related projects" n={++n}><div className="pgrid">{rel.map(r => <Link key={r.slug} to={`/projects/${r.slug}`} className="pc" style={hue(r)}><span className="mono">{r.category}</span><h3>{r.title}</h3></Link>)}</div></Sec>
      <nav className="pn"><Link to={`/projects/${prev.slug}`}>← {prev.title}</Link><Link to={`/projects/${next.slug}`}>{next.title} →</Link></nav></div></main>
}
