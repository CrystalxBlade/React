
import { useEffect, useState } from "react";

// Custom Hook 1: useCounter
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

    return { count, increment, decrement, reset };
}

// Custom Hook 2: useToggle
function useToggle(initialValue = false) {
    const [value, setValue] = useState(initialValue);

    function toggle() {
        setValue(previousValue => !previousValue);
    }

    return [value, toggle];
}

// Custom Hook 3: useLocalStorage
function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const storedValue = localStorage.getItem(key);

            return storedValue !== null
                ? JSON.parse(storedValue)
                : initialValue;
        } catch {
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error("Unable to save data:", error);
        }
    }, [key, value]);

    return [value, setValue];
}

// Custom Hook 4: useWindowSize
function useWindowSize() {
    const [windowSize, setWindowSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight
    });

    useEffect(() => {
        function handleResize() {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight
            });
        }

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return windowSize;
}

// Main Component
function CustomHooksExamples() {
    const {
        count,
        increment,
        decrement,
        reset
    } = useCounter(0);

    const [isVisible, toggleVisibility] = useToggle(false);

    const [name, setName] = useLocalStorage("username", "");

    const windowSize = useWindowSize();

    return (
        <div>
            <h2>Custom Hooks Examples</h2>

            <hr />

            <h3>1. useCounter</h3>

            <p>Count: {count}</p>

            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
            <button onClick={reset}>Reset</button>

            <hr />

            <h3>2. useToggle</h3>

            <button onClick={toggleVisibility}>
                {isVisible ? "Hide" : "Show"}
            </button>

            {isVisible && <p>This message is controlled by useToggle!</p>}

            <hr />

            <h3>3. useLocalStorage</h3>

            <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your name"
            />

            <p>Welcome, {name || "Guest"}!</p>

            <p>Your name remains saved even after refreshing the page.</p>

            <hr />

            <h3>4. useWindowSize</h3>

            <p>Width: {windowSize.width}px</p>

            <p>Height: {windowSize.height}px</p>
        </div>
    );
}

export default CustomHooksExamples;
