
import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    Outlet
} from "react-router-dom";

function Dashboard() {
    return (
        <div>
            <h1>Dashboard</h1>

            <nav>
                <Link to="/dashboard">Overview</Link>{" | "}

                <Link to="/dashboard/profile">Profile</Link>{" | "}

                <Link to="/dashboard/settings">Settings</Link>
            </nav>

            <hr />

            <Outlet />
        </div>
    );
}

function DashboardHome() {
    return (
        <div>
            <h2>Dashboard Overview</h2>
            <p>Welcome to your dashboard.</p>
        </div>
    );
}

function Profile() {
    return (
        <div>
            <h2>Profile</h2>
            <p>Manage your personal information.</p>
        </div>
    );
}

function Settings() {
    return (
        <div>
            <h2>Settings</h2>
            <p>Manage your account settings.</p>
        </div>
    );
}

function NestedRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/dashboard" element={<Dashboard />}>
                    <Route index element={<DashboardHome />} />

                    <Route
                        path="profile"
                        element={<Profile />}
                    />

                    <Route
                        path="settings"
                        element={<Settings />}
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default NestedRoutes;
