
import { useState } from "react";

// Custom Hook
function useCounter() {
    const [count, setCount] = useState(0);

    function increment() {
        setCount(previousCount => previousCount + 1);
    }

    function decrement() {
        setCount(previousCount => previousCount - 1);
    }

    function reset() {
        setCount(0);
    }

    return {
        count,
        increment,
        decrement,
        reset
    };
}

// Component
function CustomHooksBasics() {
    const { count, increment, decrement, reset } = useCounter();

    return (
        <div>
            <h2>Custom Hooks Basics</h2>

            <h3>Count: {count}</h3>

            <button onClick={increment}>
                Increment
            </button>

            <button onClick={decrement}>
                Decrement
            </button>

            <button onClick={reset}>
                Reset
            </button>
        </div>
    );
}

export default CustomHooksBasics;
