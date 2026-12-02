import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import { ProjectsIndex, ProjectDetail } from './pages/ProjectPages'
const P = lazy(() => import('./pages/Pages'))
const D = lazy(() => import('./pages/Detail'))
const paths = ['about','experience','expertise','certifications','speaking','training','research','insights','media','contact']
export default function App() {
  return <Layout><Suspense fallback={<main className="wrap">Loading…</main>}><Routes>
    <Route path="/" element={<P page="home" />} />
    {paths.map(p => <Route key={p} path={'/' + p} element={<P page={p} />} />)}
    <Route path="/projects" element={<ProjectsIndex />} /><Route path="/projects/:slug" element={<ProjectDetail />} />
    {['speaking','research','insights'].map(p => <Route key={p} path={`/${p}/:slug`} element={<D kind={p} />} />)}
    <Route path="*" element={<P page="404" />} />
  </Routes></Suspense></Layout>
}
