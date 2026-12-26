
import { createContext, useContext, useState } from "react";

// Creating Theme Context
const ThemeContext = createContext();

function Header() {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <header
            style={{
                backgroundColor: theme === "Dark" ? "#222" : "#eee",
                color: theme === "Dark" ? "#fff" : "#222",
                padding: "15px"
            }}
        >
            <h2>My React App</h2>

            <button onClick={toggleTheme}>
                Switch Theme
            </button>
        </header>
    );
}

function Content() {
    const { theme } = useContext(ThemeContext);

    return (
        <div
            style={{
                backgroundColor: theme === "Dark" ? "#333" : "#fff",
                color: theme === "Dark" ? "#fff" : "#222",
                padding: "20px"
            }}
        >
            <h2>Welcome to React!</h2>
            <p>Current Theme: {theme}</p>
        </div>
    );
}

function App() {
    const [theme, setTheme] = useState("Light");

    function toggleTheme() {
        setTheme(previousTheme =>
            previousTheme === "Light" ? "Dark" : "Light"
        );
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <div>
                <Header />
                <Content />
            </div>
        </ThemeContext.Provider>
    );
}

export default App;
