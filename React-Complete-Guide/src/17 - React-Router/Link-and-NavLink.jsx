
import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    NavLink
} from "react-router-dom";

function Home() {
    return (
        <div>
            <h2>Home Page</h2>
            <p>Welcome to the Home Page.</p>
        </div>
    );
}

function About() {
    return (
        <div>
            <h2>About Page</h2>
            <p>This is the About Page.</p>
        </div>
    );
}

function Contact() {
    return (
        <div>
            <h2>Contact Page</h2>
            <p>Contact us anytime.</p>
        </div>
    );
}

function Navbar() {
    return (
        <nav>
            <h2>Navigation Menu</h2>

            <Link to="/">Home</Link>{" | "}

            <Link to="/about">About</Link>{" | "}

            <Link to="/contact">Contact</Link>

            <hr />

            <h3>NavLink Example</h3>

            <NavLink
                to="/"
                end
                className={({ isActive }) =>
                    isActive ? "active" : ""
                }
            >
                Home
            </NavLink>{" | "}

            <NavLink
                to="/about"
                className={({ isActive }) =>
                    isActive ? "active" : ""
                }
            >
                About
            </NavLink>{" | "}

            <NavLink
                to="/contact"
                className={({ isActive }) =>
                    isActive ? "active" : ""
                }
            >
                Contact
            </NavLink>
        </nav>
    );
}

function LinkAndNavLink() {
    return (
        <BrowserRouter>
            <div>
                <h1>Link and NavLink</h1>

                <Navbar />

                <Routes>
                    <Route path="/" element={<Home />} />

                    <Route path="/about" element={<About />} />

                    <Route path="/contact" element={<Contact />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default LinkAndNavLink;
