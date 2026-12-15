
function App() {

    // Array of Fruits
    const fruits = ["Apple", "Banana", "Mango", "Orange"];

    // Array of Programming Languages
    const languages = ["JavaScript", "C#", "Java", "C++"];

    return (
        <div>
            <h1>Rendering Lists in React</h1>

            <h2>1. Fruit List</h2>

            <ul>
                {fruits.map((fruit) => (
                    <li key={fruit}>{fruit}</li>
                ))}
            </ul>

            <h2>2. Programming Languages</h2>

            <ul>
                {languages.map((language) => (
                    <li key={language}>{language}</li>
                ))}
            </ul>
        </div>
    );
}

export default App;
