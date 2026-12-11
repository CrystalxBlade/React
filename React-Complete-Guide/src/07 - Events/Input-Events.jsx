
import { useState } from "react";

function InputEvents() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleNameChange(event) {
    setName(event.target.value);
  }

  function handleEmailChange(event) {
    setEmail(event.target.value);
  }

  return (
    <div>
      <h2>Input Events</h2>

      <label>Name:</label>
      <input
        type="text"
        value={name}
        onChange={handleNameChange}
        placeholder="Enter your name"
      />

      <br /><br />

      <label>Email:</label>
      <input
        type="email"
        value={email}
        onChange={handleEmailChange}
        placeholder="Enter your email"
      />

      <h3>Live Preview</h3>

      <p>Name: {name || "Not entered yet"}</p>
      <p>Email: {email || "Not entered yet"}</p>
    </div>
  );
}

export default InputEvents;
