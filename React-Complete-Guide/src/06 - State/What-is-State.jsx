
import { useState } from "react";

function WhatIsState() {
  const [count, setCount] = useState(0);

  function increaseCount() {
    setCount(count + 1);
  }

  return (
    <div>
      <h2>What is State?</h2>

      <h3>Count: {count}</h3>

      <button onClick={increaseCount}>
        Increase
      </button>
    </div>
  );
}

export default WhatIsState;
