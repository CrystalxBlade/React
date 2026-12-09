
import { useState } from "react";

function UseStateExample() {
  // Number state
  const [age, setAge] = useState(24);

  // String state
  const [name, setName] = useState("Blade");

  // Boolean state
  const [isOnline, setIsOnline] = useState(false);

  return (
    <div>
      <h2>useState Hook</h2>

      <h3>Name: {name}</h3>
      <button onClick={() => setName("Crystal")}>
        Change Name
      </button>

      <h3>Age: {age}</h3>
      <button onClick={() => setAge(age + 1)}>
        Increase Age
      </button>

      <h3>Status: {isOnline ? "Online" : "Offline"}</h3>
      <button onClick={() => setIsOnline(!isOnline)}>
        Toggle Status
      </button>
    </div>
  );
}

export default UseStateExample;
