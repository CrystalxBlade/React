
import { useRef } from "react";

function UseRefBasics() {
    const countRef = useRef(0);

    function handleIncrement() {
        countRef.current++;

        console.log("Current Count:", countRef.current);
    }

    return (
        <div>
            <h2>useRef Basics</h2>

            <p>Open the browser console to see the count.</p>

            <button onClick={handleIncrement}>
                Increment
            </button>
        </div>
    );
}

export default UseRefBasics;
