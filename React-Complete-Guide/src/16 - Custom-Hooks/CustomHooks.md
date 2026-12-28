
# React Custom Hooks

## 1. What are Custom Hooks?

- Custom Hooks are JavaScript functions that allow us to reuse stateful logic between React components.
- They are created by developers to organize and reuse React logic.
- Custom Hooks can use built-in React Hooks such as useState, useEffect, useRef and useContext.
- A Custom Hook must start with the word `use`.

Examples:
- useCounter()
- useToggle()
- useFetch()
- useLocalStorage()

## 2. Why Use Custom Hooks?

Without Custom Hooks, we might repeat the same logic in multiple components.

Custom Hooks help us:

1. Reuse logic between components.
2. Reduce code duplication.
3. Keep components clean.
4. Organize application logic.
5. Make code easier to maintain.
6. Separate logic from UI.

## 3. Rules of Custom Hooks

1. Custom Hook names must start with `use`.
2. Custom Hooks can call other Hooks.
3. Hooks must be called at the top level.
4. Hooks should not be called inside loops, conditions or nested functions.
5. Custom Hooks must follow the Rules of Hooks.
6. Custom Hooks should be called from React components or other Custom Hooks.

## 4. Creating a Custom Hook

Example:

```jsx
import { useState } from "react";

function useCounter() {
    const [count, setCount] = useState(0);

    function increment() {
        setCount(previousCount => previousCount + 1);
    }

    function decrement() {
        setCount(previousCount => previousCount - 1);
    }

    return {
        count,
        increment,
        decrement
    };
}

export default useCounter;
```

## 5. Using a Custom Hook

```jsx
import useCounter from "./useCounter";

function Counter() {
    const { count, increment, decrement } = useCounter();

    return (
        <div>
            <h2>{count}</h2>

            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
        </div>
    );
}
```

## 6. Custom Hooks vs Normal Functions

| Normal Functions | Custom Hooks |
|---|---|
| General JavaScript functions | Functions that use React Hooks |
| Can be called in ordinary JavaScript code | Called from components or other Hooks |
| Do not automatically manage React state | Can use React state and effects |
| Do not follow Hook naming rules | Must start with `use` |

## 7. Custom Hooks vs Components

| Components | Custom Hooks |
|---|---|
| Return JSX | Usually return values and functions |
| Control UI | Manage reusable logic |
| Can use Hooks | Can use Hooks |
| Used to build interfaces | Used to share logic |

## 8. Common Custom Hooks

### useCounter
Manages a counter.

### useToggle
Switches between true and false.

### useLocalStorage
Stores and retrieves values from browser localStorage.

### useFetch
Fetches data from an API.

### useWindowSize
Tracks browser window dimensions.

## 9. Important Notes

- Custom Hooks share logic, not the same state instance.
- Every component calling a Custom Hook gets its own independent Hook state.
- Custom Hooks can return arrays, objects, values and functions.
- Custom Hooks help improve code reusability.
- Custom Hooks do not create a separate component.
- A Custom Hook must follow all Rules of Hooks.

## 10. Related Files

- Custom-Hooks-Basics.jsx
- Creating-Custom-Hooks.jsx
- Reusing-Logic.jsx
- Custom-Hooks-Examples.jsx
