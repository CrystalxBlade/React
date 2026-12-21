# Built-in React Hooks

## Introduction

React provides several built-in Hooks that allow functional components to access different React features.

These Hooks help developers manage state, handle side effects, access context, reference DOM elements, and optimize performance.

## Commonly Used Built-in Hooks

### 1. useState

`useState` allows functional components to manage state.

**Syntax:**

```jsx
const [state, setState] = useState(initialValue);
```

**Example:**

```jsx
import { useState } from "react";

function Counter() {

    const [count, setCount] = useState(0);

    return (
        <div>
            <h2>{count}</h2>

            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}

export default Counter;
```

### 2. useEffect

`useEffect` allows components to synchronize with external systems, such as APIs, timers, and browser events.

**Syntax:**

```jsx
useEffect(() => {
    // Effect logic
}, [dependencies]);
```

### 3. useContext

`useContext` allows components to access values from React Context without passing props through every component.

**Syntax:**

```jsx
const value = useContext(MyContext);
```

### 4. useRef

`useRef` creates a reference that persists between renders without causing a re-render when its value changes.

It is commonly used to access DOM elements.

**Syntax:**

```jsx
const myRef = useRef(initialValue);
```

### 5. useReducer

`useReducer` manages state using a reducer function and dispatched actions.

It is useful when state logic becomes more complex.

**Syntax:**

```jsx
const [state, dispatch] = useReducer(reducer, initialState);
```

### 6. useMemo

`useMemo` caches the result of a calculation between renders.

It can help avoid unnecessary expensive calculations.

**Syntax:**

```jsx
const cachedValue = useMemo(() => {
    return calculateValue();
}, [dependencies]);
```

### 7. useCallback

`useCallback` caches a function definition between renders.

It is useful when passing functions to optimized child components.

**Syntax:**

```jsx
const cachedFunction = useCallback(() => {
    // Function logic
}, [dependencies]);
```

### 8. useId

`useId` generates unique IDs that can be used for accessibility attributes and connecting form elements.

**Syntax:**

```jsx
const id = useId();
```

## Other Built-in Hooks

React also provides additional Hooks for specialized situations.

| Hook | Purpose |
|---|---|
| `useLayoutEffect` | Runs an effect before the browser repaints the screen. |
| `useInsertionEffect` | Runs before layout effects, mainly for CSS-in-JS libraries. |
| `useImperativeHandle` | Customizes the value exposed through a ref. |
| `useDebugValue` | Displays labels for custom Hooks in React DevTools. |
| `useTransition` | Marks state updates as non-urgent transitions. |
| `useDeferredValue` | Defers updating a value to keep the interface responsive. |
| `useSyncExternalStore` | Subscribes to external stores. |
| `useActionState` | Manages state based on the result of an Action. |
| `useOptimistic` | Displays optimistic UI updates. |

## Important Points

- Built-in Hooks are provided by React.
- Each Hook has a specific purpose.
- Hooks must follow the Rules of Hooks.
- Import Hooks from the React package.
- Not every Hook is needed in every application.

## Conclusion

Built-in Hooks provide different tools for managing component behavior. Understanding their purposes helps developers build more flexible and maintainable React applications.