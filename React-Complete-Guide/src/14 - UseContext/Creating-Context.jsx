
import { createContext, useContext } from "react";

// Creating a Context with a default value
const ThemeContext = createContext("Light");

function ThemeDisplay() {
    const theme = useContext(ThemeContext);

    return (
        <div>
            <h2>Theme Settings</h2>
            <p>Current Theme: {theme}</p>
        </div>
    );
}

function App() {
    return (
        <div>
            <ThemeDisplay />
        </div>
    );
}

export default App;
