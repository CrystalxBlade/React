
import { useState } from "react";

function StateUpdates() {
  const [count, setCount] = useState(0);

  function increaseOnce() {
    setCount(count + 1);
  }

  function increaseThreeTimes() {
    // All three calls use the same current render value.
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }

  function increaseThreeTimesCorrectly() {
    // Each updater receives the result of the previous update.
    setCount(previousCount => previousCount + 1);
    setCount(previousCount => previousCount + 1);
    setCount(previousCount => previousCount + 1);
  }

  function showSnapshot() {
    setCount(count + 1);

    console.log("Current render snapshot:", count);
  }

  return (
    <div>
      <h2>State Updates</h2>

      <h3>Count: {count}</h3>

      <button onClick={increaseOnce}>
        Increase Once
      </button>

      <button onClick={increaseThreeTimes}>
        Increase 3 Times (Direct)
      </button>

      <button onClick={increaseThreeTimesCorrectly}>
        Increase 3 Times (Functional)
      </button>

      <button onClick={showSnapshot}>
        Check Console Snapshot
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default StateUpdates;
