import './App.css'
import Counter from './component/Counter'
import{useState} from 'react'
import Employ from './component/employ'


function App() {
const [count,setCount]=useState(0)

const addCount=()=>{
    setCount(count+1)
}

let obj={
  name:'1st count',
  data:count,
  title:'kds'
}

let mep=[
  {name:"shanith",age:20},
  
  {name:"ninu",age:15},
  {name:"nichu",age:5},
]

  return (
    <>
      <div>
        <button onClick={addCount}>+</button>
        <Counter {...obj}/>                                        //spred operater
        <Counter name='2nd count' data={count}/>
        {
          mep.map((obj,index)=>{
            return(
              <div key={index}>
               {/* <Employ age={obj.age} name={obj.n}/> this is one form */}
               <Employ {...obj}/>
              
              </div>
             
            )
          })
        }
      </div>
    </>
  )
}

export default App








{/* <button onClick={addCount}>+</button>
        <Counter name='1st count' data={count}/>
        <Counter name='2nd count' data={count}/>
      </div> */}