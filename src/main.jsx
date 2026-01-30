
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './assets/scss/theme.scss'
// import './assets/scss/theme.scss'
import './assets/scss/components/variables.scss'
import 'bootstrap/dist/css/bootstrap.min.css'
import App from './App.jsx'
import Counter from './Component/Counter.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    
  </StrictMode>
)

