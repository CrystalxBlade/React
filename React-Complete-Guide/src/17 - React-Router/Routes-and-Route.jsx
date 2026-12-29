
import { BrowserRouter, Routes, Route } from "react-router-dom";

function Home() {
    return (
        <div>
            <h2>Home Page</h2>
            <p>Welcome to our website.</p>
        </div>
    );
}

function About() {
    return (
        <div>
            <h2>About Page</h2>
            <p>Learn more about our website.</p>
        </div>
    );
}

function Services() {
    return (
        <div>
            <h2>Services Page</h2>
            <p>Explore the services we provide.</p>
        </div>
    );
}

function Contact() {
    return (
        <div>
            <h2>Contact Page</h2>
            <p>Get in touch with us.</p>
        </div>
    );
}

function NotFound() {
    return (
        <div>
            <h2>404 - Page Not Found</h2>
            <p>The requested page does not exist.</p>
        </div>
    );
}

function RoutesAndRoute() {
    return (
        <BrowserRouter>
            <div>
                <h1>Routes and Route Example</h1>

                <Routes>
                    <Route path="/" element={<Home />} />

                    <Route path="/about" element={<About />} />

                    <Route path="/services" element={<Services />} />

                    <Route path="/contact" element={<Contact />} />

                    <Route path="*" element={<NotFound />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default RoutesAndRoute;
