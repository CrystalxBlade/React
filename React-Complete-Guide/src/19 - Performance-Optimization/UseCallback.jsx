import { memo, useCallback, useState } from "react";

// Memoized Child Component
const Child = memo(function Child({ onClick }) {
    console.log("Child Component Rendered");

    return (
        <button onClick={onClick}>
            Click Child Button
        </button>
    );
});

function App() {
    const [count, setCount] = useState(0);

    // Memoized Function
    const handleClick = useCallback(() => {
        console.log("Child Button Clicked!");
    }, []);

    return (
        <div>
            <h1>useCallback() Example</h1>

            <h2>Count: {count}</h2>

            <button onClick={() => setCount(prev => prev + 1)}>
                Increase Count
            </button>

            <hr />

            <Child onClick={handleClick} />
        </div>
    );
}

export default App;

/*
Explanation:

1. handleClick is created using useCallback().
2. It returns the same function reference between renders.
3. Child receives handleClick as a prop.
4. Child uses React.memo().
5. When count changes, handleClick remains the same.
6. React.memo() can skip rendering Child.

Note:
useCallback() alone does not prevent child rendering.
It becomes useful here because Child is memoized.
*/