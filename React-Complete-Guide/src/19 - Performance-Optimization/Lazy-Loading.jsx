import { lazy, Suspense, useState } from "react";

// Lazy-loaded Components
const About = lazy(() => import("./About"));
const Contact = lazy(() => import("./Contact"));

function App() {
    const [page, setPage] = useState("home");

    return (
        <div>
            <h1>React Lazy Loading Example</h1>

            <button onClick={() => setPage("home")}>
                Home
            </button>

            <button onClick={() => setPage("about")}>
                About
            </button>

            <button onClick={() => setPage("contact")}>
                Contact
            </button>

            <hr />

            <Suspense fallback={<h2>Loading Component...</h2>}>
                {page === "home" && <h2>Welcome to Home Page!</h2>}

                {page === "about" && <About />}

                {page === "contact" && <Contact />}
            </Suspense>
        </div>
    );
}

export default App;

/*
Explanation:

1. React.lazy() dynamically imports components.
2. About and Contact are not loaded immediately.
3. Clicking their respective buttons renders them.
4. Suspense displays fallback content while loading.
5. The components are loaded only when needed.

IMPORTANT:
Create these two additional files in the same folder
to run this example.
*/