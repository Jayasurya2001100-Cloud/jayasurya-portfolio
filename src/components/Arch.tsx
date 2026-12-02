import { Project } from '../data/projects'
// Column-based architecture renderer: each inner array is a stage; arrows flow left to right.
export default function Arch({ p }: { p: Project }) {
  const cols = p.arch!, W = 170, G = 56, H = 46, S = 60, mx = Math.max(...cols.map(c => c.length))
  const w = cols.length * (W + G) - G + 20, h = mx * S + 20
  const pos = (c: number, i: number) => ({ x: 10 + c * (W + G), y: 10 + i * S + ((mx - cols[c].length) * S) / 2 })
  const links: JSX.Element[] = []
  cols.slice(1).forEach((col, k) => { const c = k + 1; col.forEach((_, i) => cols[k].forEach((__, j) => {
    if (cols[k].length > 1 && col.length > 1 && i !== j) return
    const a = pos(k, j), b = pos(c, i)
    links.push(<path key={`${k}-${i}-${j}`} d={`M${a.x + W} ${a.y + H / 2} C${a.x + W + G / 2} ${a.y + H / 2} ${b.x - G / 2} ${b.y + H / 2} ${b.x} ${b.y + H / 2}`} className="lnk" markerEnd="url(#ar)" />) })) })
  return <figure className="arch"><div className="scroll"><svg viewBox={`0 0 ${w} ${h}`} style={{ minWidth: w }} role="img" aria-label={`Architecture of ${p.title}`}>
    <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--hue)" /></marker></defs>{links}
    {cols.map((c, ci) => c.map((t, i) => { const q = pos(ci, i); return <g key={ci + t}><rect x={q.x} y={q.y} width={W} height={H} rx="10" className="nd" />
      <foreignObject x={q.x} y={q.y} width={W} height={H}><div className="ndt">{t}</div></foreignObject></g> }))}</svg></div>
    <figcaption>{p.archConfirmed ? 'Confirmed architecture.' : 'Illustrative architecture: components are documented; the connections shown are illustrative.'}</figcaption></figure>
}
