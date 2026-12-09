
import { useState } from "react";

function UpdatingState() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount(count + 1);
  }

  function decrease() {
    setCount(count - 1);
  }

  function reset() {
    setCount(0);
  }

  function increaseByFive() {
    setCount(previousCount => previousCount + 5);
  }

  return (
    <div>
      <h2>Updating State</h2>

      <h3>Count: {count}</h3>

      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
      <button onClick={reset}>Reset</button>
      <button onClick={increaseByFive}>Increase by 5</button>
    </div>
  );
}

export default UpdatingState;
