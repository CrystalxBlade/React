
import { useState } from "react";

// Reusable Custom Hook
function useCounter(initialValue = 0) {
    const [count, setCount] = useState(initialValue);

    function increment() {
        setCount(previousCount => previousCount + 1);
    }

    function decrement() {
        setCount(previousCount => previousCount - 1);
    }

    function reset() {
        setCount(initialValue);
    }

    return {
        count,
        increment,
        decrement,
        reset
    };
}

// First Component
function CounterOne() {
    const {
        count,
        increment,
        decrement,
        reset
    } = useCounter(0);

    return (
        <div>
            <h3>Counter One: {count}</h3>

            <button onClick={increment}>+</button>
            <button onClick={decrement}>-</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
}

// Second Component
function CounterTwo() {
    const {
        count,
        increment,
        decrement,
        reset
    } = useCounter(100);

    return (
        <div>
            <h3>Counter Two: {count}</h3>

            <button onClick={increment}>+</button>
            <button onClick={decrement}>-</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
}

// Main Component
function ReusingLogic() {
    return (
        <div>
            <h2>Reusing Logic with Custom Hooks</h2>

            <CounterOne />

            <hr />

            <CounterTwo />
        </div>
    );
}

export default ReusingLogic;
