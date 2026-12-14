
# 08 - Conditional Rendering in React

## 1. What is Conditional Rendering?

Conditional Rendering means displaying different UI elements or components based on certain conditions.

React allows us to control what appears on the screen using JavaScript conditions.

For example:
- Displaying a Login button when a user is logged out.
- Displaying a Logout button when a user is logged in.
- Showing a loading message while data is being fetched.
- Displaying different messages depending on a user's age.

## 2. Why Do We Need Conditional Rendering?

Conditional Rendering helps us create dynamic user interfaces.

Without conditional rendering, we would have difficulty displaying different content based on user interactions or application data.

Common use cases:

1. Login and Logout buttons.
2. Loading indicators.
3. Error messages.
4. User authentication.
5. Showing or hiding elements.
6. Displaying different components based on conditions.

## 3. Conditional Rendering Using If-Else

JavaScript's `if-else` statements can be used to determine which content should be displayed.

Example:

```jsx
function App() {

    const isLoggedIn = true;

    if (isLoggedIn) {
        return <h1>Welcome Back!</h1>;
    } else {
        return <h1>Please Login</h1>;
    }

}

export default App;
```

Here:
- If `isLoggedIn` is true, React displays "Welcome Back!"
- If `isLoggedIn` is false, React displays "Please Login".

Note: `if-else` statements cannot be written directly inside JSX expressions. They are generally used before the return statement or inside a function.

## 4. Conditional Rendering Using Ternary Operator

The Ternary Operator is a shorter way of writing an `if-else` condition.

Syntax:

```javascript
condition ? expressionIfTrue : expressionIfFalse;
```

Example:

```jsx
function App() {

    const isLoggedIn = true;

    return (
        <div>
            {isLoggedIn ? <h1>Welcome Back!</h1> : <h1>Please Login</h1>}
        </div>
    );

}

export default App;
```

Here:
- If the condition is true, the first expression is executed.
- If the condition is false, the second expression is executed.

## 5. Conditional Rendering Using Logical AND (&&)

The Logical AND operator `&&` can be used to display an element only when a condition is true.

Syntax:

```javascript
condition && expression;
```

Example:

```jsx
function App() {

    const isLoggedIn = true;

    return (
        <div>
            {isLoggedIn && <h1>Welcome Back!</h1>}
        </div>
    );

}

export default App;
```

Here:
- If `isLoggedIn` is true, React displays "Welcome Back!"
- If `isLoggedIn` is false, nothing is displayed.

Important:
Be careful when using numbers with the `&&` operator.

Example:

```jsx
{items.length && <p>Items available</p>}
```

If `items.length` is 0, React may display `0` on the screen.

A safer approach is:

```jsx
{items.length > 0 && <p>Items available</p>}
```

## 6. Conditional Rendering Using Variables

We can store JSX elements inside variables and display them depending on conditions.

Example:

```jsx
function App() {

    const isLoggedIn = true;

    let message;

    if (isLoggedIn) {
        message = <h1>Welcome Back!</h1>;
    } else {
        message = <h1>Please Login</h1>;
    }

    return (
        <div>
            {message}
        </div>
    );

}

export default App;
```

## 7. Conditional Rendering of Components

React allows us to render completely different components depending on a condition.

Example:

```jsx
function Login() {
    return <h2>Please Login</h2>;
}

function Dashboard() {
    return <h2>Welcome to Dashboard</h2>;
}

function App() {

    const isLoggedIn = true;

    return (
        <div>
            {isLoggedIn ? <Dashboard /> : <Login />}
        </div>
    );

}

export default App;
```

Here:
- If `isLoggedIn` is true, the Dashboard component is displayed.
- If `isLoggedIn` is false, the Login component is displayed.

## 8. Comparison of Conditional Rendering Methods

| Method | Purpose |
|---|---|
| If-Else | Used for multiple or complex conditions |
| Ternary Operator | Used for choosing between two expressions |
| Logical AND (&&) | Used to display something only when a condition is true |
| Variables | Used to store JSX elements before rendering |
| Conditional Components | Used to display different React components |

## 9. Important Points

1. Conditional Rendering allows React to display UI based on conditions.
2. JavaScript conditions can be used to control JSX.
3. If-Else statements cannot be written directly inside JSX expressions.
4. Ternary operators can be used directly inside JSX.
5. Logical AND (`&&`) is useful for displaying elements conditionally.
6. JSX elements can be stored inside variables.
7. React components can also be rendered conditionally.
8. Always be careful when using `&&` with numeric values.

## 10. Summary

Conditional Rendering makes React applications dynamic by allowing different UI elements to appear based on conditions.

The main techniques are:

- If-Else Statements
- Ternary Operator
- Logical AND Operator
- Conditional Variables
- Conditional Components

## Related Files

1. If-Else.jsx
2. Ternary-Operator.jsx
3. Logical-AND.jsx
4. Conditional-Components.jsx
