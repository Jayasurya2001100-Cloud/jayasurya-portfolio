import React from 'react'; import { createRoot } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'; import { HelmetProvider } from 'react-helmet-async'
import App from './App'; import './styles.css'
createRoot(document.getElementById('root')!).render(<HelmetProvider><MemoryRouter><App /></MemoryRouter></HelmetProvider>)
