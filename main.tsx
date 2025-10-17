import React from 'react'
import { createRoot } from 'react-dom/client'
import Portfolio from './components/Portfolio'
import './index.css'

const rootElement = document.getElementById('root')!
const root = createRoot(rootElement)
root.render(
  <React.StrictMode>
    <Portfolio />
  </React.StrictMode>
)
