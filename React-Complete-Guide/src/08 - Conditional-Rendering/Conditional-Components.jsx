
function Login() {
    return (
        <div>
            <h2>Login Page</h2>
            <p>Please login to continue.</p>
        </div>
    );
}

function Dashboard() {
    return (
        <div>
            <h2>Dashboard</h2>
            <p>Welcome Back, Blade!</p>
        </div>
    );
}

function Loading() {
    return (
        <div>
            <h2>Loading...</h2>
            <p>Please wait while we load your data.</p>
        </div>
    );
}

function App() {

    const isLoggedIn = true;
    const isLoading = false;

    return (
        <div>
            <h1>Conditional Components</h1>

            {/* Checking Loading Condition */}
            {isLoading ? (
                <Loading />
            ) : isLoggedIn ? (
                <Dashboard />
            ) : (
                <Login />
            )}
        </div>
    );
}

export default App;
