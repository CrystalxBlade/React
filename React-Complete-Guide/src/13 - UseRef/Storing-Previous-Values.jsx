
import { useEffect, useRef, useState } from "react";

function StoringPreviousValues() {
    const [count, setCount] = useState(0);

    const previousCountRef = useRef(null);

    useEffect(() => {
        previousCountRef.current = count;
    }, [count]);

    return (
        <div>
            <h2>Storing Previous Values</h2>

            <h3>Current Count: {count}</h3>

            <h3>
                Previous Count: {previousCountRef.current ?? "None"}
            </h3>

            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>

            <button onClick={() => setCount(count - 1)}>
                Decrement
            </button>
        </div>
    );
}

export default StoringPreviousValues;
