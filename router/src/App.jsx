import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import About from './container/About'
import Profile from './container/Profile'
import { data, Link, Route, Routes,useNavigate } from 'react-router'
import { AppContext } from './appContext'


function App() {
  // const [count, setCount] = useState('')
  const nav=useNavigate()
  const [count,setCount]=useState(10)




  return (
    <>
      <div className='App'>

        
          {/* <Link to='/about'>About</Link>
          <Link to='/profile'>Profile</Link> */}

          <button onClick={()=>nav('/about')}>About</button>
          <button onClick={()=>nav('/profile')}>Profile</button>
          <AppContext.Provider value={{data:count}}>
            <Routes>
            <Route path='/about' element={<About />} />
            <Route path='/profile' element={<Profile/>} />
           </Routes>
          </AppContext.Provider>

      </div>
    </>
  )
}

export default App
