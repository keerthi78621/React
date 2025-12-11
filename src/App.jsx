import React from 'react'

function App(x) {
  console.log(x.name);
  
  return (
   <>
   <h1>App Component</h1>
   <p>the value is {x.value}</p>
   <p>the name is {x.name}</p>
   </>
  )
}

export default App