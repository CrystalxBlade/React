
import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    useParams
} from "react-router-dom";

function Home() {
    return (
        <div>
            <h2>Users List</h2>

            <ul>
                <li>
                    <Link to="/users/101">Blade</Link>
                </li>

                <li>
                    <Link to="/users/102">Crystal</Link>
                </li>

                <li>
                    <Link to="/users/103">Knight</Link>
                </li>
            </ul>
        </div>
    );
}

function UserProfile() {
    const { id } = useParams();

    const users = {
        101: "Blade",
        102: "Crystal",
        103: "Knight"
    };

    const username = users[id];

    return (
        <div>
            <h2>User Profile</h2>

            {username ? (
                <>
                    <p>User ID: {id}</p>
                    <p>Username: {username}</p>
                </>
            ) : (
                <p>User not found.</p>
            )}
        </div>
    );
}

function ParamsExample() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/users/:id" element={<UserProfile />} />
            </Routes>
        </BrowserRouter>
    );
}

export default ParamsExample;
