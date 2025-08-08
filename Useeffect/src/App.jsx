import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Conter from './container/Conter'

function App() {
  const [state, setState] = useState(false)

  return (
    <>
    <div>
       <h1 onClick={()=>setState(!state)}>click</h1>
       {state && <Conter/> }
       

    </div>
    </>
  )
}

export default App
