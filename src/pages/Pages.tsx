import { useState, FormEvent } from 'react'; import { Link } from 'react-router-dom'
import Seo from '../components/Seo'; import Network from '../components/Network'
import { site, education, bio } from '../data/siteConfig'; import { experience } from '../data/experience'; import { projects } from '../data/projects'
import { certifications } from '../data/certifications'; import { talks } from '../data/speaking'; import { publications } from '../data/publications'
import { trainingOrgs, trainingNote } from '../data/training'; import { skills } from '../data/skills'; import { posts } from '../data/blog'
import { speakingPortfolio, speakingDomains } from '../data/speakingPortfolio'
const Tags = ({ a }: { a: string[] }) => <p className="tags">{a.map(s => <span key={s}>{s}</span>)}</p>
function Contact() {
  const [s, setS] = useState<'idle' | 'busy' | 'ok' | 'err'>('idle')
  const submit = async (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); setS('busy')
    try { const r = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(e.currentTarget) as any).toString() }); setS(r.ok ? 'ok' : 'err') } catch { setS('err') } }
  if (s === 'ok') return <p role="status">Thanks — your message was sent.</p>
  return <form onSubmit={submit} className="form"><input type="hidden" name="form-name" value="contact" /><input name="bot-field" className="hp" tabIndex={-1} autoComplete="off" />
    <label>Full name<input name="name" required /></label><label>Email<input name="email" type="email" required /></label><label>Organization<input name="org" /></label>
    <label>Inquiry type<select name="type">{['AI Engineering Collaboration','Conference Speaking Invitation','Corporate Training','Research Collaboration','Technical Consulting','General Professional Inquiry'].map(o => <option key={o}>{o}</option>)}</select></label>
    <label>Message<textarea name="message" required minLength={10} rows={5} /></label>
    <button disabled={s === 'busy'}>{s === 'busy' ? 'Sending…' : 'Send message'}</button>{s === 'err' && <p role="alert">Could not send. Please email {site.email}.</p>}</form>
}
function Projects() {
  const cats = ['All', ...Array.from(new Set(projects.map(p => p.category)))]; const [c, setC] = useState('All')
  return <><div className="tags">{cats.map(x => <button key={x} className={x === c ? 'on' : ''} onClick={() => setC(x)}>{x}</button>)}</div>
    <div className="grid">{projects.filter(p => c === 'All' || p.category === c).map(p => <Link className="card" key={p.slug} to={'/projects/' + p.slug}><p className="mono">{p.category} · {p.status}</p><h3>{p.title}</h3><p>{p.summary}</p><Tags a={p.stack} /></Link>)}</div></>
}
function Certs() {
  const [sel, setSel] = useState<number | null>(null)
  return <><div className="grid">{certifications.map((c, i) => <button className="card badge" key={c.id} onClick={() => setSel(i)}><img src={c.img} alt={c.name} loading="lazy" /><b>{c.name}</b><span className="mono">{c.issuer} · {c.status}</span></button>)}</div>
    {sel !== null && <div className="modal" role="dialog" aria-modal="true" onClick={() => setSel(null)}><div className="card" onClick={e => e.stopPropagation()}><img src={certifications[sel].img} alt="" /><h3>{certifications[sel].name}</h3>
      <p>Status: {certifications[sel].status}<br />Credential ID: {certifications[sel].credentialId || '—'}<br />Issued: {certifications[sel].issued || '—'}</p>
      {certifications[sel].verifyUrl && <a href={certifications[sel].verifyUrl}>Verify</a>}<button autoFocus onClick={() => setSel(null)}>Close</button></div></div>}</>
}
export default function Pages({ page }: { page: string }) {
  const m: Record<string, [string, string]> = { home: [site.name, site.intro], about: ['About', bio.slice(0, 150)], experience: ['Experience', 'Career timeline of Jayasurya SM.'], projects: ['Projects', 'AI, data and automation projects.'], expertise: ['Expertise', 'Technology ecosystem.'], certifications: ['Certifications', 'Microsoft, Google and Claude certifications.'], speaking: ['Speaking', 'Conference talks in India and Malaysia.'], training: ['Training', 'Corporate training and mentorship.'], research: ['Research', 'Publications.'], insights: ['Insights', 'Technical articles.'], media: ['Media & Press', 'Bio and media kit.'], contact: ['Contact', 'Get in touch.'], '404': ['Not found', 'Page not found.'] }
  const [t, d] = m[page]; const path = page === 'home' ? '/' : '/' + page; const feat = talks[0]
  let body
  if (page === 'home') body = <>
    <section className="hero"><Network /><div className="cover"><img src="/photos/cover.png" alt="Jayasurya SM" /></div><div className="wrap"><p className="mono">AI Engineer | Generative AI | Agentic Systems</p><h1>{site.tagline}</h1><p>{site.intro}</p>
      <p className="tags">{site.roles.map(r => <span key={r}>{r}</span>)}</p><p><Link className="btn" to="/projects">Explore My Work</Link> <Link className="btn ghost" to="/about">About Me</Link> <Link className="btn ghost" to="/contact">Invite Me to Speak</Link></p></div></section>
    <section className="wrap stats">{site.stats.map(s => <div key={s.label}><b>{s.value}</b><span>{s.label}</span></div>)}</section>
    <section className="wrap"><h2>Featured talk</h2><Link className="card" to={'/speaking/' + feat.slug}><p className="mono">{feat.date} · {feat.country}</p><h3>{feat.title}</h3><p>{feat.event}</p></Link></section>
    <section className="wrap"><h2>Selected projects</h2><div className="grid">{projects.slice(0, 3).map(p => <Link className="card" key={p.slug} to={'/projects/' + p.slug}><h3>{p.title}</h3><p>{p.summary}</p></Link>)}</div></section>
    <section className="wrap"><h2>Let’s Build Something Intelligent.</h2><p>Open to conversations around AI engineering, enterprise innovation, speaking, research and collaboration.</p><Link className="btn" to="/contact">Contact Me</Link></section></>
  else if (page === 'about') body = <><img className="me" src="/photos/headshot.jpg" alt="Jayasurya SM" /><p>{bio}</p><h2>Education</h2>{education.map(e => <p key={e.degree}><b>{e.degree}</b><br />{e.school} · {e.period} · GPA {e.gpa}</p>)}</>
  else if (page === 'experience') body = <>{experience.map(e => <article className="card" key={e.role + e.period}><p className="mono">{e.period} · {e.location}</p><h3>{e.role}</h3><p>{e.company}</p><ul>{e.points.map(p => <li key={p}>{p}</li>)}</ul></article>)}</>
  else if (page === 'projects') body = <Projects />
  else if (page === 'expertise') body = <>{Object.entries(skills).map(([k, v]) => <section key={k}><h3>{k}</h3><Tags a={v} /></section>)}</>
  else if (page === 'certifications') body = <Certs />
  else if (page === 'speaking') body = <><div className="speaking-portfolio">
    {speakingPortfolio.map(section => <section key={section.title}><h2>{section.title}</h2><div className="grid">{section.entries.map(entry => <article className={`card${entry.images ? ' speaking-feature' : ''}`} key={entry.title}><h3>{entry.title}</h3>{entry.details.map(detail => <p key={detail}>{detail}</p>)}{entry.images && <div className="speaking-photos">{entry.images.map((image, index) => <img key={image} src={image} alt={`${entry.title} photo ${index + 1}`} loading="lazy" />)}</div>}</article>)}</div></section>)}
    <p><a href={site.social.sessionize}>Sessionize – Speaker Profile</a></p>
    <section><h2>Core Speaking Domains</h2><ul>{speakingDomains.map(domain => <li key={domain}>{domain}</li>)}</ul></section>
    <p className="muted">This is the consolidated record from our discussions and the details supplied. Entries marked “To be confirmed” need verification before being used as formally documented speaking credentials.</p>
  </div></>
  else if (page === 'training') body = <><p>{trainingNote}</p><h2>Corporate Training &amp; Enterprise Sessions</h2>{trainingOrgs.map(o => <article className="card" key={o.org}><h3>{o.org}</h3><p>{o.focus}</p></article>)}<Link className="btn" to="/contact">Training inquiry</Link></>
  else if (page === 'research') body = <>{publications.map(p => <Link className="card" key={p.slug} to={'/research/' + p.slug}><p className="mono">{p.venue} · {p.date}</p><h3>{p.title}</h3></Link>)}</>
  else if (page === 'insights') body = <>{posts.map(p => <Link className="card" key={p.slug} to={'/insights/' + p.slug}><p className="mono">{p.category}{p.draft ? ' · DRAFT' : ''}</p><h3>{p.title}</h3></Link>)}</>
  else if (page === 'media') body = <><img className="me" src="/photos/headshot.jpg" alt="Headshot" /><p>{bio}</p><p><a href={'mailto:' + site.email + '?subject=Media inquiry'}>Media inquiries</a></p><h2>Find me online</h2><ul className="media-links">
    <li><a href={site.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
    <li><a href={site.social.youtube} target="_blank" rel="noreferrer">YouTube</a></li>
    <li><a href={site.social.github} target="_blank" rel="noreferrer">GitHub</a></li>
    <li><a href={site.social.hackerrank} target="_blank" rel="noreferrer">HackerRank</a></li>
    <li><a href={site.social.leetcode} target="_blank" rel="noreferrer">LeetCode</a></li>
  </ul><p className="muted">Downloadable PDFs: add files to /public and link them here.</p></>
  else if (page === 'contact') body = <><p><a href={'mailto:' + site.email}>{site.email}</a> · <a href={site.social.sessionize}>Sessionize</a></p><Contact /></>
  else body = <Link to="/">Back home</Link>
  return <><Seo title={t} desc={d} path={path} />{page === 'home' ? body : <main className="wrap"><h1>{t}</h1>{body}</main>}</>
}
