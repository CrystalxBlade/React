
import { createContext, useContext, useState } from "react";

// Creating Context
const CountContext = createContext();

function CounterDisplay() {
    const count = useContext(CountContext);

    return (
        <h2>Current Count: {count}</h2>
    );
}

function App() {
    const [count, setCount] = useState(0);

    return (
        <CountContext.Provider value={count}>
            <div>
                <h2>useContext Hook</h2>

                <CounterDisplay />

                <button onClick={() => setCount(count + 1)}>
                    Increment
                </button>

                <button onClick={() => setCount(count - 1)}>
                    Decrement
                </button>
            </div>
        </CountContext.Provider>
    );
}

export default App;
