import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { AuthProvider } from "../src/context/AuthContext.jsx";



import App from "./App";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)
