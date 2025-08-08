import React from 'react'

function Counter({name,...obj}) {
  return (
    <div>
      <h1>{name}{obj.data}</h1>
    </div>
  )
}

export default Counter
