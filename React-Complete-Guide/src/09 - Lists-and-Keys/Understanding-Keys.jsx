
function App() {

    // Array of Student Objects
    const students = [
        { id: 101, name: "Blade", course: "React" },
        { id: 102, name: "Crystal", course: "JavaScript" },
        { id: 103, name: "Knight", course: "C#" },
        { id: 104, name: "Hornet", course: "Java" }
    ];

    return (
        <div>
            <h1>Understanding Keys in React</h1>

            <h2>Student Details</h2>

            <ul>
                {students.map((student) => (
                    <li key={student.id}>
                        <h3>{student.name}</h3>
                        <p>Student ID: {student.id}</p>
                        <p>Course: {student.course}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;
