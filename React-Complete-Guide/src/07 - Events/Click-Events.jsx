
function ClickEvents() {
  function handleClick() {
    alert("Button clicked!");
  }

  function greetUser(name) {
    alert(`Hello, ${name}!`);
  }

  function handleEvent(event) {
    console.log("Event type:", event.type);
    console.log("Clicked element:", event.target);
    console.log("Handler element:", event.currentTarget);
  }

  return (
    <div>
      <h2>Click Events</h2>

      {/* Passing a function reference */}
      <button onClick={handleClick}>
        Click Me
      </button>

      {/* Passing an argument */}
      <button onClick={() => greetUser("Blade")}>
        Greet Blade
      </button>

      {/* Using an inline arrow function */}
      <button onClick={() => alert("Welcome to React!")}>
        Show Message
      </button>

      {/* Accessing the event object */}
      <button onClick={handleEvent}>
        Check Event
      </button>
    </div>
  );
}

export default ClickEvents;
