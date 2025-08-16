import { useState } from 'react'
import './App.css'
import { Firebase } from "./firebase/config"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='App'>
        <button onClick={() => {
          Firebase.firestore().collection('products').doc('bX2G8GwweaiLkuEmMe8n').delete().then(()=>{
            console.log('done       ');
            
          })
          // get().then(snapshot => {
          //   snapshot.forEach((obj) => {
          //     return console.log(obj.data());
          //   })
          // })
        }}>Click me</button>
      </div>
    </>
  )
}

export default App
