import { useEffect, useState } from "react";

function DependencyArray() {

    const [count, setCount] = useState(0);
    const [name, setName] = useState("Blade");

    // Runs after every commit
    useEffect(() => {
        console.log("Effect without dependency array");
    });

    // Runs after the initial mount
    useEffect(() => {
        console.log("Effect with empty dependency array");
    }, []);

    // Runs after mount and whenever count changes
    useEffect(() => {
        console.log("Count changed:", count);
    }, [count]);

    // Runs after mount and whenever name changes
    useEffect(() => {
        console.log("Name changed:", name);
    }, [name]);

    return (
        <div>
            <h2>Dependency Array</h2>

            <h3>Count: {count}</h3>

            <button onClick={() => setCount(count + 1)}>
                Increase Count
            </button>

            <h3>Name: {name}</h3>

            <button onClick={() => setName("Crystal")}>
                Change Name
            </button>
        </div>
    );
}

export default DependencyArray;