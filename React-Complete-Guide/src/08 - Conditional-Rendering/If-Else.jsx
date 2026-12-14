
function App() {

    const isLoggedIn = true;

    let message;

    // Checking the login condition
    if (isLoggedIn) {
        message = <h2>Welcome Back, Blade!</h2>;
    } else {
        message = <h2>Please Login First.</h2>;
    }

    // Multiple Conditions
    const age = 20;

    let ageMessage;

    if (age >= 18) {
        ageMessage = <p>You are eligible to vote.</p>;
    } else {
        ageMessage = <p>You are not eligible to vote.</p>;
    }

    return (
        <div>
            <h1>If-Else Conditional Rendering</h1>

            <h2>1. Login Status</h2>
            {message}

            <h2>2. Age Verification</h2>
            {ageMessage}
        </div>
    );
}

export default App;
