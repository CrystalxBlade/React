
import { BrowserRouter, Routes, Route } from "react-router-dom";

function Home() {
    return <h2>Welcome to the Home Page!</h2>;
}

function About() {
    return <h2>This is the About Page.</h2>;
}

function Contact() {
    return <h2>This is the Contact Page.</h2>;
}

function BrowserRouterExample() {
    return (
        <BrowserRouter>
            <div>
                <h1>BrowserRouter Example</h1>

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default BrowserRouterExample;
