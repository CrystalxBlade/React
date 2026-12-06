
function JSXRules() {
  const name = "Crystal";

  return (
    <div>
      {/* Rule 1: Use one parent element */}

      {/* Rule 2: Close every JSX tag */}
      <h1>Hello React!</h1>
      <img
        src="https://placehold.co/150"
        alt="Placeholder"
      />

      {/* Rule 3: Use className instead of class */}
      <p className="description">
        Learning JSX rules.
      </p>

      {/* Rule 4: Use camelCase for event attributes */}
      <button onClick={() => alert("Hello " + name)}>
        Click Me
      </button>

      {/* Rule 5: Use curly braces for JavaScript */}
      <h2>Welcome, {name}!</h2>
    </div>
  );
}

export default JSXRules;
