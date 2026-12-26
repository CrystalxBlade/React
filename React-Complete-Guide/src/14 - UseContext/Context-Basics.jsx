
import { createContext, useContext } from "react";

// Creating Context
const UserContext = createContext();

function Profile() {
    // Accessing Context
    const user = useContext(UserContext);

    return (
        <div>
            <h2>User Profile</h2>
            <p>Welcome, {user}!</p>
        </div>
    );
}

function App() {
    return (
        <UserContext.Provider value="Blade">
            <Profile />
        </UserContext.Provider>
    );
}

export default App;
