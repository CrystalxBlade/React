import { lazy, Suspense, useState } from "react";

// Dynamically importing components
const Home = lazy(() => import("./Home"));
const Dashboard = lazy(() => import("./Dashboard"));
const Profile = lazy(() => import("./Profile"));

function App() {
    const [page, setPage] = useState("home");

    return (
        <div>
            <h1>Code Splitting Example</h1>

            <nav>
                <button onClick={() => setPage("home")}>
                    Home
                </button>

                <button onClick={() => setPage("dashboard")}>
                    Dashboard
                </button>

                <button onClick={() => setPage("profile")}>
                    Profile
                </button>
            </nav>

            <hr />

            <Suspense fallback={<h2>Loading Page...</h2>}>
                {page === "home" && <Home />}

                {page === "dashboard" && <Dashboard />}

                {page === "profile" && <Profile />}
            </Suspense>
        </div>
    );
}

export default App;

/*
Explanation:

1. Each component is dynamically imported.
2. Vite creates separate JavaScript chunks for these imports.
3. The browser loads a chunk when its component is requested.
4. Suspense displays loading content while the chunk loads.

Lazy loading is one practical way to implement
component-level code splitting.
*/