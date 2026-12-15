
# 09 - Lists and Keys in React

## 1. What are Lists in React?

Lists are collections of multiple items that we want to display on the user interface.

For example:
- A list of users.
- A list of products.
- A list of students.
- A list of movies.
- A list of tasks in a Todo application.

React allows us to render lists using JavaScript array methods.

## 2. What is an Array?

An Array is a data structure used to store multiple values in a single variable.

Example:

```javascript
const fruits = ["Apple", "Banana", "Mango", "Orange"];
```

Here:
- `fruits` is an array.
- Each value is an array element.
- Array indexing starts from 0.

| Index | Value |
|---|---|
| 0 | Apple |
| 1 | Banana |
| 2 | Mango |
| 3 | Orange |

## 3. Rendering Lists in React

React allows us to display multiple elements by using JavaScript array methods.

Example:

```jsx
function App() {

    const fruits = ["Apple", "Banana", "Mango"];

    return (
        <div>
            <h1>Fruit List</h1>

            <ul>
                {fruits.map((fruit) => (
                    <li>{fruit}</li>
                ))}
            </ul>
        </div>
    );
}

export default App;
```

Here:
- `fruits` is an array containing multiple values.
- `map()` iterates through the array.
- Each fruit is displayed inside an `<li>` element.

Note: This example demonstrates rendering, but it is missing React keys. We will cover keys later in this folder.

## 4. What is the map() Method?

The `map()` method is a JavaScript array method that creates a new array by applying a function to every element of the original array.

Syntax:

```javascript
array.map((element) => {
    return newValue;
});
```

Example:

```javascript
const numbers = [1, 2, 3, 4];

const doubledNumbers = numbers.map((number) => {
    return number * 2;
});

console.log(doubledNumbers);
```

Output:

```text
[2, 4, 6, 8]
```

Important points:
- `map()` executes a callback function for every array element.
- It returns a new array.
- It does not modify the original array.
- It is commonly used in React to render lists.

## 5. Rendering Lists Using map()

We can use `map()` to convert array elements into JSX elements.

Example:

```jsx
function App() {

    const students = ["Blade", "Crystal", "Knight"];

    return (
        <div>
            <h1>Student List</h1>

            <ul>
                {students.map((student, index) => (
                    <li key={index}>{student}</li>
                ))}
            </ul>
        </div>
    );
}

export default App;
```

Here:
- `student` represents the current array element.
- `index` represents its position in the array.
- `key` helps React identify each rendered element.

## 6. What are Keys in React?

Keys are special attributes used by React to identify elements in a list.

They help React identify which items have been:
- Added.
- Removed.
- Updated.
- Reordered.

Keys help React update the user interface efficiently when a list changes.

Example:

```jsx
function App() {

    const fruits = ["Apple", "Banana", "Mango"];

    return (
        <ul>
            {fruits.map((fruit, index) => (
                <li key={index}>{fruit}</li>
            ))}
        </ul>
    );
}

export default App;
```

Here, `key={index}` provides an identifier for each list item.

## 7. Why are Keys Important?

Keys help React match list elements between renders.

Without keys, React may display a warning in the browser console:

```text
Each child in a list should have a unique "key" prop.
```

Keys help React determine which elements need to be updated, added, or removed.

## 8. Using Unique IDs as Keys

Using unique IDs is generally the preferred approach when rendering lists.

Example:

```jsx
function App() {

    const students = [
        { id: 1, name: "Blade" },
        { id: 2, name: "Crystal" },
        { id: 3, name: "Knight" }
    ];

    return (
        <div>
            <h1>Students</h1>

            <ul>
                {students.map((student) => (
                    <li key={student.id}>
                        {student.name}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;
```

Here:
- Each student is an object.
- Every student has a unique ID.
- `key={student.id}` gives React a stable identifier.

## 9. Why Should We Avoid Using Array Index as a Key?

Using an array index as a key can cause problems when list items are added, removed, or reordered.

Example:

```jsx
<li key={index}>{student.name}</li>
```

Suppose a student is removed from the beginning of the list.

The indexes of the remaining students change.

React may then associate existing elements with the wrong data, which can cause unexpected behavior, especially when list items contain input fields or component state.

Prefer unique and stable IDs whenever possible.

Using indexes can be acceptable when:
- The list is static.
- Items are never reordered.
- Items are never added or removed.
- Items have no changing internal state.

## 10. Keys Must Be Unique Among Siblings

Keys should be unique among elements rendered by the same parent.

Example:

```jsx
const users = [
    { id: 1, name: "Blade" },
    { id: 2, name: "Crystal" }
];

function App() {

    return (
        <ul>
            {users.map((user) => (
                <li key={user.id}>
                    {user.name}
                </li>
            ))}
        </ul>
    );
}

export default App;
```

The IDs identify each sibling list item.

## 11. Important Points

1. Arrays store multiple values in a single variable.
2. React uses JavaScript array methods to render lists.
3. `map()` creates a new array by transforming each element.
4. `map()` is commonly used to generate JSX elements.
5. Keys help React identify elements in lists.
6. Keys should be unique among siblings.
7. Prefer stable unique IDs instead of array indexes.
8. Keys are used internally by React and are not ordinary props passed to components.

## 12. Summary

Lists allow us to display multiple items dynamically in React.

The `map()` method converts array elements into JSX elements.

Keys help React identify list items and efficiently update the user interface when the list changes.

## Related Files

1. Rendering-Lists.jsx
2. Using-map.jsx
3. Understanding-Keys.jsx
