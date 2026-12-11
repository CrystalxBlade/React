
import { useState } from "react";

function FormEvents() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    setSubmitted(true);

    console.log("Name:", name);
    console.log("Email:", email);
  }

  return (
    <div>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>

          <input
            type="text"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setSubmitted(false);
            }}
            placeholder="Enter your name"
            required
          />
        </div>

        <br />

        <div>
          <label>Email:</label>

          <input
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setSubmitted(false);
            }}
            placeholder="Enter your email"
            required
          />
        </div>

        <br />

        <button type="submit">
          Submit
        </button>
      </form>

      {submitted && (
        <div>
          <h3>Form Submitted Successfully!</h3>
          <p>Name: {name}</p>
          <p>Email: {email}</p>
        </div>
      )}
    </div>
  );
}

export default FormEvents;
