# Rules of React Hooks

React Hooks follow specific rules that developers must follow to ensure components work correctly.

There are two fundamental Rules of Hooks.

## 1. Only Call Hooks at the Top Level

Hooks must always be called at the top level of a React function component or custom Hook.

Do not call Hooks inside:

- Conditions (`if` and `else`).
- Loops (`for` and `while`).
- Nested functions.
- Event handlers.
- Callback functions.

### Incorrect Example

```jsx
import { useState } from "react";

function Counter({ isActive }) {

    if (isActive) {
        const [count, setCount] = useState(0);
    }

    return <h1>Counter</h1>;
}
```

**Why is this incorrect?**

The Hook is inside a condition. Depending on the condition, React might encounter a different number of Hook calls during rendering.

### Correct Example

```jsx
import { useState } from "react";

function Counter({ isActive }) {

    const [count, setCount] = useState(0);

    if (!isActive) {
        return <h1>Counter is inactive</h1>;
    }

    return (
        <div>
            <h1>Count: {count}</h1>
            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}

export default Counter;
```

**Explanation:**

The Hook is called before the condition, ensuring it runs in the same order on every render.

## 2. Only Call Hooks from React Functions

Hooks should only be called inside:

1. React function components.
2. Custom Hooks.

Do not call Hooks inside ordinary JavaScript functions.

### Incorrect Example

```jsx
import { useState } from "react";

function calculateCount() {

    const [count, setCount] = useState(0);

    return count;
}
```

**Why is this incorrect?**

`calculateCount()` is an ordinary JavaScript function, not a React component or custom Hook.

### Correct Example

```jsx
import { useState } from "react";

function useCounter() {

    const [count, setCount] = useState(0);

    return { count, setCount };
}
```

**Explanation:**

The function is now a custom Hook because its name starts with `use`.

It can be used inside a React function component or another custom Hook.

## Common Mistakes

| Mistake | Correct Approach |
|---|---|
| Calling Hooks inside conditions | Call Hooks at the top level. |
| Calling Hooks inside loops | Call Hooks outside loops. |
| Calling Hooks inside event handlers | Call Hooks at the component's top level. |
| Calling Hooks inside ordinary functions | Use Hooks inside components or custom Hooks. |
| Changing Hook call order | Keep Hook calls in a consistent order. |

## ESLint Plugin

React provides an ESLint plugin that helps detect violations of the Rules of Hooks.

Install it if it is not already included in your project:

```bash
npm install eslint-plugin-react-hooks --save-dev
```

## Important Points

- Always call Hooks at the top level.
- Never call Hooks conditionally.
- Hooks should only be used inside React function components or custom Hooks.
- Custom Hooks must start with `use`.
- Follow the Rules of Hooks to avoid unexpected behavior.

## Conclusion

The Rules of Hooks ensure React can correctly track Hook calls between renders. Following these rules helps prevent bugs and keeps React components predictable.