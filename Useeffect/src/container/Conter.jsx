import React from 'react'
import {useState,useEffect} from 'react'

function Conter() {
  const [count,setCount]=useState(0)
  
  useEffect(()=>{
    console.log("mounting");

     console.log('updating'+count);
     


    return()=>{
      console.log("unmounting"+count);
      
    }
    
  },[count])

  
  
  return (
    <div>
      <h1>hello i am shanith : {count}</h1>
      <button onClick={()=>setCount(count+1)}>+</button>

    </div>
  )
}

export default Conter
