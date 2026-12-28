
import { useState } from "react";

// Custom Hook 1: useToggle
function useToggle(initialValue = false) {
    const [value, setValue] = useState(initialValue);

    function toggle() {
        setValue(previousValue => !previousValue);
    }

    return [value, toggle];
}

// Custom Hook 2: useCounter
function useCounter(initialValue = 0) {
    const [count, setCount] = useState(initialValue);

    function increment() {
        setCount(previousCount => previousCount + 1);
    }

    function decrement() {
        setCount(previousCount => previousCount - 1);
    }

    return { count, increment, decrement };
}

// Component
function CreatingCustomHooks() {
    const [isVisible, toggleVisibility] = useToggle(false);

    const {
        count,
        increment,
        decrement
    } = useCounter(10);

    return (
        <div>
            <h2>Creating Custom Hooks</h2>

            <h3>Toggle Example</h3>

            <button onClick={toggleVisibility}>
                {isVisible ? "Hide Message" : "Show Message"}
            </button>

            {isVisible && <p>Hello Blade! Welcome to React.</p>}

            <hr />

            <h3>Counter Example</h3>

            <p>Count: {count}</p>

            <button onClick={increment}>
                Increment
            </button>

            <button onClick={decrement}>
                Decrement
            </button>
        </div>
    );
}

export default CreatingCustomHooks;
