
function EventPropagation() {
  function handleParentClick() {
    console.log("Parent clicked");
  }

  function handleButtonClick() {
    console.log("Button clicked");
  }

  function handleStoppedClick(event) {
    event.stopPropagation();

    console.log("Button clicked. Propagation stopped!");
  }

  function handleParentCapture() {
    console.log("Parent capture phase");
  }

  function handleChildClick() {
    console.log("Child clicked");
  }

  return (
    <div>
      <h2>Event Propagation</h2>

      <h3>1. Event Bubbling</h3>

      <div
        onClick={handleParentClick}
        style={{
          padding: "20px",
          backgroundColor: "lightblue"
        }}
      >
        Parent

        <button onClick={handleButtonClick}>
          Click Me
        </button>
      </div>

      <h3>2. stopPropagation()</h3>

      <div
        onClick={() => console.log("Parent clicked")}
        style={{
          padding: "20px",
          backgroundColor: "lightgreen"
        }}
      >
        Parent

        <button onClick={handleStoppedClick}>
          Stop Propagation
        </button>
      </div>

      <h3>3. Event Capturing</h3>

      <div
        onClickCapture={handleParentCapture}
        onClick={() => console.log("Parent bubbling phase")}
        style={{
          padding: "20px",
          backgroundColor: "lightpink"
        }}
      >
        Parent

        <button onClick={handleChildClick}>
          Click Child
        </button>
      </div>
    </div>
  );
}

export default EventPropagation;
