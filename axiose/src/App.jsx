import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'

function App() {
  const [state, setState] = useState([])

  return (
    <>
      <button onClick={()=>{
         axios.get('https://jsonplaceholder.typicode.com/posts')
         .then((response)=>{
          console.log(response.data);
          setState(response.data)
        })
      }}>Click</button>

      {state.map((obj,index)=>{
       return(
        <div>
           <h1>{index+1}</h1>
         <h3>{obj.body}</h3>
        </div>
       )
      })}
    </>
  )
}

export default App
