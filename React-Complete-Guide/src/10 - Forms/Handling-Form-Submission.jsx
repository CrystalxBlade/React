import { useState } from "react";

function HandlingFormSubmission() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [submittedData, setSubmittedData] = useState(null);

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        setSubmittedData(formData);

        console.log("Submitted Data:", formData);

        setFormData({
            name: "",
            email: "",
            message: ""
        });
    }

    return (
        <div>
            <h2>Handling Form Submission</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name: </label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Email: </label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Message: </label>
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Enter your message"
                        required
                    />
                </div>

                <br />

                <button type="submit">Submit</button>
            </form>

            {submittedData && (
                <div>
                    <h3>Submitted Information</h3>

                    <p>Name: {submittedData.name}</p>
                    <p>Email: {submittedData.email}</p>
                    <p>Message: {submittedData.message}</p>
                </div>
            )}
        </div>
    );
}

export default HandlingFormSubmission;