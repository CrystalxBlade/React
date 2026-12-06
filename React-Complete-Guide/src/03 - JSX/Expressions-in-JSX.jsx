
function ExpressionsInJSX() {
  const name = "Crystal";
  const age = 24;
  const isLearning = true;

  const games = ["Tekken 8", "Elden Ring", "Silksong"];

  function greet() {
    return "Welcome to my React project!";
  }

  return (
    <div>
      <h1>JavaScript Expressions in JSX</h1>

      {/* Variable */}
      <p>Name: {name}</p>

      {/* Mathematical expression */}
      <p>Age next year: {age + 1}</p>

      {/* Function call */}
      <p>{greet()}</p>

      {/* Ternary operator */}
      <p>
        Status: {isLearning ? "Learning React" : "Not Learning"}
      </p>

      {/* Array map method */}
      <h2>My Favourite Games</h2>

      <ul>
        {games.map((game) => (
          <li key={game}>{game}</li>
        ))}
      </ul>
    </div>
  );
}

export default ExpressionsInJSX;
