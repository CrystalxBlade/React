import { useEffect, useState } from "react";

function UseEffectBasics() {

    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("Component rendered or updated");
    });

    useEffect(() => {
        console.log("Component mounted");
    }, []);

    return (
        <div>
            <h2>useEffect Basics</h2>

            <h3>Count: {count}</h3>

            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}

export default UseEffectBasics;