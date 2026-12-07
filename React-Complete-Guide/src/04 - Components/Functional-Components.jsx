
function Greeting() {
  return <h1>Hello, Crystal!</h1>;
}

function WelcomeMessage() {
  return <p>Welcome to my React learning journey.</p>;
}

function FunctionalComponents() {
  return (
    <div>
      <h2>Functional Components</h2>

      <Greeting />

      <WelcomeMessage />
    </div>
  );
}

export default FunctionalComponents;
