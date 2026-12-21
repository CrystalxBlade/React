# Creating Custom Hooks in React

## What Are Custom Hooks?

Custom Hooks are JavaScript functions that allow developers to reuse stateful logic between multiple React components.

They are created using built-in React Hooks such as `useState`, `useEffect`, and `useRef`.

A custom Hook must always start with the word `use`.

Examples:

- `useCounter()`
- `useToggle()`
- `useFetch()`
- `useLocalStorage()`

## Why Use Custom Hooks?

Custom Hooks help developers:

- Reuse logic between components.
- Avoid repeating the same code.
- Keep components clean and organized.
- Separate component logic into reusable functions.
- Make applications easier to maintain.

## Creating Your First Custom Hook

Let's create a simple custom Hook called `useCounter`.

### Step 1: Create a Custom Hook

**useCounter.js**

```jsx
import { useState } from "react";

function useCounter() {

    const [count, setCount] = useState(0);

    const increase = () => {
        setCount(count + 1);
    };

    const decrease = () => {
        setCount(count - 1);
    };

    const reset = () => {
        setCount(0);
    };

    return {
        count,
        increase,
        decrease,
        reset
    };
}

export default useCounter;
```

### Step 2: Use the Custom Hook in a Component

**Counter.jsx**

```jsx
import useCounter from "./useCounter";

function Counter() {

    const { count, increase, decrease, reset } = useCounter();

    return (
        <div>
            <h2>Count: {count}</h2>

            <button onClick={increase}>
                Increase
            </button>

            <button onClick={decrease}>
                Decrease
            </button>

            <button onClick={reset}>
                Reset
            </button>
        </div>
    );
}

export default Counter;
```

## More Examples of Custom Hooks

### 1. useToggle

A custom Hook for toggling between `true` and `false`.

```jsx
import { useState } from "react";

function useToggle(initialValue = false) {

    const [value, setValue] = useState(initialValue);

    const toggle = () => {
        setValue(previousValue => !previousValue);
    };

    return [value, toggle];
}

export default useToggle;
```

### 2. useLocalStorage

A custom Hook for storing and retrieving values from browser local storage.

```jsx
import { useState } from "react";

function useLocalStorage(key, initialValue) {

    const [value, setValue] = useState(() => {

        const storedValue = localStorage.getItem(key);

        return storedValue !== null
            ? JSON.parse(storedValue)
            : initialValue;
    });

    const updateValue = (newValue) => {

        setValue(newValue);

        localStorage.setItem(
            key,
            JSON.stringify(newValue)
        );
    };

    return [value, updateValue];
}

export default useLocalStorage;
```

### 3. useDocumentTitle

A custom Hook for updating the browser tab title.

```jsx
import { useEffect } from "react";

function useDocumentTitle(title) {

    useEffect(() => {
        document.title = title;
    }, [title]);

}

export default useDocumentTitle;
```

## Custom Hooks vs Regular Functions

| Custom Hooks | Regular Functions |
|---|---|
| Can use React Hooks. | Cannot directly use React Hooks. |
| Must start with `use`. | Can have any valid function name. |
| Used inside React components or other custom Hooks. | Can be called from ordinary JavaScript code. |
| Can reuse stateful React logic. | Usually handle regular JavaScript logic. |

## Important Points

- Custom Hooks allow logic to be reused between components.
- Their names must start with `use`.
- Custom Hooks can use other built-in Hooks.
- Custom Hooks do not share state automatically between different component instances.
- Each component calling a custom Hook gets its own Hook state.
- Custom Hooks must follow the Rules of Hooks.

## Conclusion

Custom Hooks make React applications more reusable and organized. They allow developers to extract component logic into separate functions and use that logic across multiple components without repeating code.