import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// 💡 CORRECT: Import the default export without braces
import AppProvider from './context/AppContext.jsx' 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* The component tag name stays the same: <AppProvider> */}
    <AppProvider> 
      <App />
    </AppProvider>
  </StrictMode>,
)