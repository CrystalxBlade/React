
function App() {

    const isLoggedIn = true;
    const isDarkMode = false;

    return (
        <div>
            <h1>Ternary Operator</h1>

            {/* Login Status */}
            <h2>
                {isLoggedIn ? "Welcome Back!" : "Please Login"}
            </h2>

            {/* Button Text */}
            <button>
                {isLoggedIn ? "Logout" : "Login"}
            </button>

            {/* Theme Status */}
            <p>
                {isDarkMode ? "Dark Mode Enabled" : "Light Mode Enabled"}
            </p>
        </div>
    );
}

export default App;
