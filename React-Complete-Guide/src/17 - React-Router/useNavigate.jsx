
import {
    BrowserRouter,
    Routes,
    Route,
    useNavigate
} from "react-router-dom";

function Home() {
    const navigate = useNavigate();

    function goToAbout() {
        navigate("/about");
    }

    function goToContact() {
        navigate("/contact");
    }

    return (
        <div>
            <h2>Home Page</h2>

            <button onClick={goToAbout}>
                Go to About
            </button>

            <button onClick={goToContact}>
                Go to Contact
            </button>
        </div>
    );
}

function About() {
    const navigate = useNavigate();

    return (
        <div>
            <h2>About Page</h2>

            <button onClick={() => navigate("/")}>
                Go Home
            </button>

            <button onClick={() => navigate(-1)}>
                Go Back
            </button>
        </div>
    );
}

function Contact() {
    const navigate = useNavigate();

    return (
        <div>
            <h2>Contact Page</h2>

            <button onClick={() => navigate("/")}>
                Return Home
            </button>
        </div>
    );
}

function NavigateExample() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/about" element={<About />} />

                <Route path="/contact" element={<Contact />} />
            </Routes>
        </BrowserRouter>
    );
}

export default NavigateExample;
