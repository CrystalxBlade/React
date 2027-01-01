import React, { useState } from "react";

// Normal Child Component
function NormalChild({ name }) {
    console.log("Normal Child Rendered");

    return <h3>Normal Child: {name}</h3>;
}

// Memoized Child Component
const MemoizedChild = React.memo(function MemoizedChild({ name }) {
    console.log("Memoized Child Rendered");

    return <h3>Memoized Child: {name}</h3>;
});

function App() {
    const [count, setCount] = useState(0);
    const [name, setName] = useState("Crystal");

    console.log("Parent Component Rendered");

    return (
        <div>
            <h1>React.memo() Example</h1>

            <h2>Count: {count}</h2>

            <button onClick={() => setCount(count + 1)}>
                Increase Count
            </button>

            <button onClick={() => setName("Blade")}>
                Change Name
            </button>

            <hr />

            <NormalChild name={name} />

            <MemoizedChild name={name} />
        </div>
    );
}

export default App;

/*
Explanation:

1. NormalChild renders whenever its parent renders.
2. MemoizedChild uses React.memo().
3. When count changes, name remains the same.
4. React.memo() can skip rendering MemoizedChild.
5. When name changes, MemoizedChild renders again.

Open the browser console to observe rendering.

Note:
React StrictMode may cause additional render logs
during development.
*/