import { useState } from "react"

function Player()
{

  let [counter, setCounter] = useState(1)

const addValue = () =>
{
  console.log('addValue Clicked', counter)
  counter += 1
  setCounter(counter)
}

const subValue = () =>
{
  counter -= 1
  setCounter(counter)
}


  return (
    <>
    <h1>This is a Heros score {counter}</h1>
    <button onClick={addValue}>Add Value</button>
    <br />
    <button onClick={subValue}>Sub Value</button>
    </>
  )
}

export default Player
