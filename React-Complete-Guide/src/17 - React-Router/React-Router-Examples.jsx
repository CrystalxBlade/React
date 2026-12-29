
import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    NavLink,
    Outlet,
    useNavigate,
    useParams
} from "react-router-dom";

// Home Page
function Home() {
    return (
        <div>
            <h2>Home Page</h2>
            <p>Welcome to our React website!</p>
        </div>
    );
}

// About Page
function About() {
    return (
        <div>
            <h2>About Page</h2>
            <p>This website demonstrates React Router.</p>
        </div>
    );
}

// Contact Page
function Contact() {
    const navigate = useNavigate();

    return (
        <div>
            <h2>Contact Page</h2>

            <p>Contact us for more information.</p>

            <button onClick={() => navigate("/")}>
                Return Home
            </button>
        </div>
    );
}

// User Profile Page
function UserProfile() {
    const { id } = useParams();

    return (
        <div>
            <h2>User Profile</h2>
            <p>Welcome, User {id}!</p>
        </div>
    );
}

// Dashboard Parent Component
function Dashboard() {
    return (
        <div>
            <h2>Dashboard</h2>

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

// Dashboard Child Components
function DashboardHome() {
    return <h3>Dashboard Overview</h3>;
}

function DashboardProfile() {
    return <h3>Dashboard Profile</h3>;
}

function DashboardSettings() {
    return <h3>Dashboard Settings</h3>;
}

// 404 Page
function NotFound() {
    return (
        <div>
            <h2>404 - Page Not Found</h2>

            <p>The page you are looking for does not exist.</p>

            <Link to="/">Go Home</Link>
        </div>
    );
}

// Navigation Bar
function Navbar() {
    return (
        <nav>
            <h2>React Router Website</h2>

            <NavLink to="/" end>
                Home
            </NavLink>{" | "}

            <NavLink to="/about">
                About
            </NavLink>{" | "}

            <NavLink to="/contact">
                Contact
            </NavLink>{" | "}

            <NavLink to="/dashboard">
                Dashboard
            </NavLink>
        </nav>
    );
}

// Main Application
function ReactRouterExamples() {
    return (
        <BrowserRouter>
            <div>
                <Navbar />

                <hr />

                <Routes>
                    <Route path="/" element={<Home />} />

                    <Route path="/about" element={<About />} />

                    <Route path="/contact" element={<Contact />} />

                    <Route
                        path="/users/:id"
                        element={<UserProfile />}
                    />

                    <Route path="/dashboard" element={<Dashboard />}>
                        <Route
                            index
                            element={<DashboardHome />}
                        />

                        <Route
                            path="profile"
                            element={<DashboardProfile />}
                        />

                        <Route
                            path="settings"
                            element={<DashboardSettings />}
                        />
                    </Route>

                    <Route path="*" element={<NotFound />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default ReactRouterExamples;
