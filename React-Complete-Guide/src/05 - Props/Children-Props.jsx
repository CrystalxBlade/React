
function Card({ children }) {
  return (
    <div>
      <h2>My Card</h2>

      {children}
    </div>
  );
}

function ChildrenProps() {
  return (
    <div>
      <h1>Children Props</h1>

      <Card>
        <h3>Welcome, Crystal!</h3>
        <p>Learning React is fun.</p>
      </Card>

      <Card>
        <h3>My Skills</h3>
        <ul>
          <li>JavaScript</li>
          <li>React</li>
          <li>C#</li>
        </ul>
      </Card>

      <Card>
        <button>Click Me</button>
      </Card>
    </div>
  );
}

export default ChildrenProps;
