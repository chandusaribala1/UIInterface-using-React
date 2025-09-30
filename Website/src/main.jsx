import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import Firstpage from './Component/Firstpage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Firstpage />
  </StrictMode>,
)
