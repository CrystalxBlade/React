
function App() {

    const isLoggedIn = true;
    const hasNotification = true;
    const hasMessages = false;

    const messageCount = 5;

    return (
        <div>
            <h1>Logical AND Conditional Rendering</h1>

            {/* Display Welcome Message */}
            {isLoggedIn && <h2>Welcome Back, Blade!</h2>}

            {/* Display Notification */}
            {hasNotification && <p>You have a new notification.</p>}

            {/* Display Messages */}
            {hasMessages && <p>You have new messages.</p>}

            {/* Display Message Count */}
            {messageCount > 0 && (
                <p>You have {messageCount} unread messages.</p>
            )}
        </div>
    );
}

export default App;
