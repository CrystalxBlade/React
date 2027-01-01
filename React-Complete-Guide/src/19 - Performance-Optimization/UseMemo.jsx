import { useMemo, useState } from "react";

function App() {
    const [count, setCount] = useState(0);
    const [number, setNumber] = useState(5);

    // Expensive calculation
    const result = useMemo(() => {
        console.log("Calculating Result...");

        let total = 0;

        for (let i = 0; i < 100000000; i++) {
            total += number;
        }

        return total;
    }, [number]);

    return (
        <div>
            <h1>useMemo() Example</h1>

            <h2>Count: {count}</h2>
            <h2>Number: {number}</h2>
            <h2>Calculation Result: {result}</h2>

            <button onClick={() => setCount(count + 1)}>
                Increase Count
            </button>

            <button onClick={() => setNumber(number + 1)}>
                Increase Number
            </button>
        </div>
    );
}

export default App;

/*
Explanation:

1. useMemo() stores the calculated result.
2. The calculation depends on number.
3. Increasing count does not change number.
4. Therefore, the calculation is not repeated.
5. Increasing number changes the dependency.
6. Therefore, the calculation runs again.

Note:
The large loop is only for demonstration.
Real applications should optimize actual expensive work.
*/