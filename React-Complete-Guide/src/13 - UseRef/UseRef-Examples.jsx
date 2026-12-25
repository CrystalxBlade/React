
import { useRef, useState } from "react";

function UseRefExamples() {
    const [name, setName] = useState("");

    const renderCountRef = useRef(0);

    const inputRef = useRef(null);

    renderCountRef.current++;

    function handleFocus() {
        inputRef.current.focus();
    }

    function handleClear() {
        setName("");
        inputRef.current.focus();
    }

    return (
        <div>
            <h2>useRef Examples</h2>

            <h3>Input Example</h3>

            <input
                ref={inputRef}
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your name"
            />

            <br />
            <br />

            <button onClick={handleFocus}>
                Focus Input
            </button>

            <button onClick={handleClear}>
                Clear Input
            </button>

            <h3>Hello, {name || "Guest"}!</h3>

            <hr />

            <h3>Component Render Count</h3>

            <p>
                Rendered: {renderCountRef.current} times
            </p>

            <p>
                Changing the ref does not trigger another render.
            </p>
        </div>
    );
}

export default UseRefExamples;
