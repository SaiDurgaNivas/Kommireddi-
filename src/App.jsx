import { useEffect, useState } from 'react'

import './App.css'

function App() {
  const [name , setName] = useState("Tester");
  const changeName = () => {
    name == "Tester" ? setName("Aditya") : setName("Tester");
    const changeName  = () =>{
    }
    useEffect( () => {
      console.log("Name changed")
    } ,[name])
  }

  return (
    <>
      <h1 className='text-4xl'>welcome sampath girlfriend Page  - {name}</h1>
    
    <button onClick = {changeName} className = 'bg-blue-800 text-white px-4 py-2 rounded hover:bg-blue-600 focus:ring-1'> Name:Pravalika (MBA)</button>
    </>
  )
}

export default App
