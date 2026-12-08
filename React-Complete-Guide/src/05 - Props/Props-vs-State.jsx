
import { useState } from "react";

// Child Component
function UserProfile({ name, age }) {
  return (
    <div>
      <h2>User Profile</h2>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </div>
  );
}

// Parent Component
function PropsVsState() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Props vs State</h1>

      {/* Passing data through props */}
      <UserProfile
        name="Crystal"
        age={24}
      />

      <hr />

      {/* Managing data using state */}
      <h2>Counter: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrease
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default PropsVsState;
