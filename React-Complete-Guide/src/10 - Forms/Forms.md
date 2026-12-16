# React Forms

## 1. Introduction to Forms

Forms are used to collect information from users in web applications.

Common examples:
- Login forms
- Registration forms
- Contact forms
- Search forms
- Feedback forms

React provides different ways to manage form inputs and handle submissions.

## 2. Controlled Components

A controlled component is an input element whose value is managed by React state.

It uses:
- `useState()` to store the input value.
- `value` to connect the input to state.
- `onChange` to update the state.

Example:

```jsx
import { useState } from "react";

function App() {
    const [name, setName] = useState("");

    return (
        <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
        />
    );
}

export default App;
```

## 3. Uncontrolled Components

An uncontrolled component is an input element whose value is managed by the DOM rather than React state.

It commonly uses:
- `useRef()` to create a reference.
- `ref` to connect the reference to an input.
- `ref.current.value` to access the input value.

Example:

```jsx
import { useRef } from "react";

function App() {
    const nameRef = useRef(null);

    function handleSubmit(event) {
        event.preventDefault();

        console.log(nameRef.current.value);
    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" ref={nameRef} />
            <button type="submit">Submit</button>
        </form>
    );
}

export default App;
```

## 4. Controlled vs Uncontrolled Components

| Controlled Components | Uncontrolled Components |
|---|---|
| Managed by React state | Managed by the DOM |
| Uses `useState()` | Commonly uses `useRef()` |
| Uses `value` | Commonly uses `defaultValue` |
| Updates state with `onChange` | Reads values using refs |
| Useful for dynamic forms | Useful for simple form interactions |

## 5. Form Validation

Form validation checks whether the information entered by a user meets certain requirements.

Common validation rules:
- Required fields
- Valid email format
- Minimum password length
- Maximum input length
- Matching passwords

### HTML Validation Attributes

| Attribute | Purpose |
|---|---|
| `required` | Makes an input mandatory |
| `minLength` | Sets minimum text length |
| `maxLength` | Sets maximum text length |
| `type="email"` | Checks email format |
| `min` | Sets minimum numeric value |
| `max` | Sets maximum numeric value |
| `pattern` | Defines an input pattern |

### Custom Validation

JavaScript conditions can also validate form inputs.

```jsx
if (password.length < 6) {
    setError("Password must contain at least 6 characters");
    return;
}
```

## 6. Handling Form Submission

React uses the `onSubmit` event to handle form submissions.

Example:

```jsx
function handleSubmit(event) {
    event.preventDefault();

    console.log("Form submitted");
}
```

### preventDefault()

`event.preventDefault()` prevents the browser's default form submission behavior.

Without it, the browser may reload or navigate away from the current page when a form is submitted.

## 7. Important Form Events and Attributes

| Event / Attribute | Purpose |
|---|---|
| `onChange` | Handles input changes |
| `onSubmit` | Handles form submission |
| `value` | Sets the current input value |
| `defaultValue` | Sets the initial uncontrolled input value |
| `placeholder` | Displays temporary input guidance |
| `required` | Makes an input mandatory |
| `disabled` | Disables an input |
| `readOnly` | Prevents editing |
| `type` | Defines the input type |
| `name` | Identifies the input field |

## 8. Important React Hooks

### useState()

Stores and updates form input values.

```jsx
const [email, setEmail] = useState("");
```

### useRef()

Creates a reference to access a DOM element.

```jsx
const inputRef = useRef(null);
```

## 9. Summary

- Forms collect information from users.
- Controlled components use React state.
- Uncontrolled components use the DOM.
- `useState()` manages controlled input values.
- `useRef()` provides access to uncontrolled inputs.
- Form validation checks user input.
- `onSubmit` handles form submission.
- `preventDefault()` prevents the browser's default submission behavior.