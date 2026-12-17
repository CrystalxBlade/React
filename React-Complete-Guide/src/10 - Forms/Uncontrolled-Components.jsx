import { useRef } from "react";

function UncontrolledComponents() {
    const nameRef = useRef(null);
    const emailRef = useRef(null);

    function handleSubmit(event) {
        event.preventDefault();

        const name = nameRef.current.value;
        const email = emailRef.current.value;

        console.log("Name:", name);
        console.log("Email:", email);

        alert(`Welcome, ${name}!`);

        nameRef.current.value = "";
        emailRef.current.value = "";
    }

    return (
        <div>
            <h2>Uncontrolled Components</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name: </label>
                    <input
                        type="text"
                        ref={nameRef}
                        placeholder="Enter your name"
                    />
                </div>

                <br />

                <div>
                    <label>Email: </label>
                    <input
                        type="email"
                        ref={emailRef}
                        placeholder="Enter your email"
                    />
                </div>

                <br />

                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default UncontrolledComponents;