import { useContext, useEffect, useState } from 'react'
// import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './pages/Home'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Signup1 from './pages/Signup1'
import Login1 from './pages/Login1'
import Create1 from './pages/Create1'
import { AuthContext, FirebaseContext } from './store/FirebaceContext'


function App() {
  const [count, setCount] = useState(0)
  const { setUser } = useContext(AuthContext)
  const { firebase } = useContext(FirebaseContext)
  useEffect(() => {
    
    firebase.auth().onAuthStateChanged((user) => {
      setUser(user);
    });
  })


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/signup' element={<Signup1 />} />
          <Route path='/login' element={<Login1 />} />
          <Route path='/create' element={<Create1/>} />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
