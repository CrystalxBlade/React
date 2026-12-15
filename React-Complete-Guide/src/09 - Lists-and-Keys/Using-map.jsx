
function App() {

    // Array of Numbers
    const numbers = [1, 2, 3, 4, 5];

    // Array of Students
    const students = [
        { id: 1, name: "Blade", age: 24 },
        { id: 2, name: "Crystal", age: 22 },
        { id: 3, name: "Knight", age: 23 }
    ];

    // Using map() to transform numbers
    const doubledNumbers = numbers.map((number) => {
        return number * 2;
    });

    return (
        <div>
            <h1>Using map() in React</h1>

            <h2>1. Original Numbers</h2>

            <ul>
                {numbers.map((number) => (
                    <li key={number}>{number}</li>
                ))}
            </ul>

            <h2>2. Doubled Numbers</h2>

            <ul>
                {doubledNumbers.map((number) => (
                    <li key={number}>{number}</li>
                ))}
            </ul>

            <h2>3. Student Details</h2>

            <ul>
                {students.map((student) => (
                    <li key={student.id}>
                        Name: {student.name} | Age: {student.age}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;
