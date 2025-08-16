import React, { useContext } from 'react'
import { AppContext } from '../appContext'

function  Two(props) {
    const {data}= useContext(AppContext)
  return (
    <div style={{backgroundColor:'green',width:'600px'}}>
      <h1>Leyar two {data}</h1>
    </div>
  )
}

export default Two
