import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  
  let counter = 15

  const addValue = () => 
  {
    counter += 1
    console.log('Clicked', counter)
  }

  return (
    <>
    <div className="main">
    <h1>Yo Wassup Gang</h1>
    <h2>Counter Value: {counter}</h2>


    <button onClick = {addValue}>Add Value</button>
    <br />
    <button>Remove Value</button>
    </div>
    </>
  )
}

export default App
