import { useEffect, useState } from "react";

function UseEffectExamples() {

    const [count, setCount] = useState(0);
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    // Example 1: Updating document title
    useEffect(() => {
        document.title = `Count: ${count}`;
    }, [count]);

    // Example 2: Listening to window resize events
    useEffect(() => {

        function handleResize() {
            setWindowWidth(window.innerWidth);
        }

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };

    }, []);

    return (
        <div>
            <h2>useEffect Examples</h2>

            <section>
                <h3>Example 1: Document Title</h3>

                <p>Count: {count}</p>

                <button onClick={() => setCount(count + 1)}>
                    Increase Count
                </button>
            </section>

            <section>
                <h3>Example 2: Window Resize</h3>

                <p>Window Width: {windowWidth}px</p>

                <p>Resize your browser window to see the change.</p>
            </section>
        </div>
    );
}

export default UseEffectExamples;