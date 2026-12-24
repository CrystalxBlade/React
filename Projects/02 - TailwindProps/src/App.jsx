import { useState } from 'react'
import './App.css'
import Card1 from './Components/Card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='bg-green-400 text-black p-4 rounded-xl'>Tailwing Test</h1>

      <Card1/>

    </>
  )
}

export default App
