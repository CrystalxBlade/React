
import { createContext, useContext } from "react";

// Creating Context
const UserContext = createContext("Guest");

function Profile() {
    const user = useContext(UserContext);

    return (
        <div>
            <h2>Profile Component</h2>
            <p>Username: {user}</p>
        </div>
    );
}

function Dashboard() {
    return (
        <div>
            <h2>Dashboard Component</h2>
            <Profile />
        </div>
    );
}

function App() {
    return (
        <UserContext.Provider value="Crystal">
            <Dashboard />
        </UserContext.Provider>
    );
}

export default App;
