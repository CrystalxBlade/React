
import { useRef } from "react";

function AccessingDOM() {
    const inputRef = useRef(null);

    function handleFocus() {
        inputRef.current.focus();
    }

    function handleClear() {
        inputRef.current.value = "";
        inputRef.current.focus();
    }

    return (
        <div>
            <h2>Accessing DOM Using useRef</h2>

            <input
                ref={inputRef}
                type="text"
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
        </div>
    );
}

export default AccessingDOM;
