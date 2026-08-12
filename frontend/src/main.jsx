import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GoogleOAuthProvider } from '@react-oauth/google'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId="17399766180-k9nac21e2fj9lesohjuglls9rnl9071v.apps.googleusercontent.com
">
      <App />
    </GoogleOAuthProvider>
  </StrictMode>,
)
