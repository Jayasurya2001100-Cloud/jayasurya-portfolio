import { useState, useEffect, ReactNode } from 'react'; import { NavLink, Link, useLocation } from 'react-router-dom'; import { site } from '../data/siteConfig'
const nav = ['about','experience','projects','expertise','certifications','speaking','training','research','insights','media','contact']
export default function Layout({ children }: { children: ReactNode }) {
  const [light, setLight] = useState(false); const loc = useLocation()
  useEffect(() => { scrollTo(0, 0) }, [loc.pathname])
  useEffect(() => { document.documentElement.dataset.theme = light ? 'light' : 'dark' }, [light])
  return <>
    <Link to="/" className="logo brand">JS<i /></Link>
    {children}
    <footer className="wrap foot">© {new Date().getFullYear()} {site.name} · <a href={'mailto:' + site.email}>{site.email}</a> · <a href={site.social.sessionize}>Sessionize</a></footer>
    <nav className="dock" aria-label="Main">{nav.map(n => <NavLink key={n} to={'/' + n}>{n}</NavLink>)}<button onClick={() => setLight(!light)} aria-label="Toggle theme">{light ? '☾' : '☀'}</button></nav></>
}
