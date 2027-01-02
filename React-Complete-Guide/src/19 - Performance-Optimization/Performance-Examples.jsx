import { memo, useCallback, useMemo, useState } from "react";

// Memoized Child Component
const Student = memo(function Student({ name, onShow }) {
    console.log("Student Component Rendered");

    return (
        <div>
            <h3>Student: {name}</h3>

            <button onClick={onShow}>
                Show Student
            </button>
        </div>
    );
});

function App() {
    const [count, setCount] = useState(0);

    const [students, setStudents] = useState([
        "Crystal",
        "Blade",
        "Knight",
        "Hornet"
    ]);

    // Memoized Calculation
    const totalStudents = useMemo(() => {
        console.log("Calculating Total Students...");

        return students.length;
    }, [students]);

    // Memoized Function
    const showStudent = useCallback(() => {
        console.log("Student Information Displayed");
    }, []);

    return (
        <div>
            <h1>React Performance Examples</h1>

            <h2>Counter: {count}</h2>

            <button onClick={() => setCount(prev => prev + 1)}>
                Increase Counter
            </button>

            <hr />

            <h2>Total Students: {totalStudents}</h2>

            <h2>Student List</h2>

            {students.map((student) => (
                <Student
                    key={student}
                    name={student}
                    onShow={showStudent}
                />
            ))}

            <button
                onClick={() =>
                    setStudents(prev => [...prev, "Ghost"])
                }
            >
                Add Student
            </button>
        </div>
    );
}

export default App;

/*
Explanation:

1. React.memo() memoizes the Student component.
2. useMemo() memoizes the total student count.
3. useCallback() memoizes the showStudent function.
4. Increasing the counter does not change students.
5. Student components can skip unnecessary rendering.
6. Adding a student changes the students array.
7. The total count is recalculated.
8. The new Student component is rendered.

This example combines three important
React performance optimization techniques.
*/