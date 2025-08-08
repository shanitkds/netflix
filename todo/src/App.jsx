import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { use } from 'react'

function App() {
  const [arr,setArr]=useState([])
  const [input, setInput] = useState('')


  const inputValue=()=>{
        setArr([...arr,{id:Date.now(), Text:input,status:false}])
        setInput("")
        console.log(arr);
        
  }

  return (
    <>
      <input type="text" value={input} onChange={(e)=>setInput(e.target.value)} />
      <button onClick={inputValue}>push</button>
      {
        arr.map((list,index)=>{
           
          return(
            <div key={index}>
             <h1>{list.Text}<input onChange={(e)=>{
              console.log(e.target.checked);
              console.log(list);

              setArr(arr.filter(obj2=>{
                if (obj2.status===list.status) {

                  obj2.status=e.target.checked
                  
                }
                return obj2
              }))
              
             }} value={list.status} type='checkbox'/></h1>
           </div>
          )
           console.log(list);
           
        })
      }
    </>
  )
}

export default App
