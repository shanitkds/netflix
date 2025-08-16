import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Context, { FirebaseContext } from './store/FirebaceContext.jsx'
import firebase from './firebase/config.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FirebaseContext.Provider value={{firebase}}>
      <Context>
      <App />
      </Context>
    </FirebaseContext.Provider>
  </StrictMode>,
)
