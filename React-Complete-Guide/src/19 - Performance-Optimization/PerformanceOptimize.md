# 19 - Performance Optimization

## Introduction

Performance Optimization in React means improving the speed, responsiveness, and efficiency of a React application.

As an application grows, it may contain:
- Many components.
- Large lists of data.
- Complex calculations.
- Multiple API requests.
- Heavy JavaScript files.
- Frequent component re-renders.

Without proper optimization, an application may become slow and consume unnecessary resources.

React provides several techniques and APIs to help optimize application performance.

## Why Performance Optimization Is Important

1. Improves application loading speed.
2. Reduces unnecessary component re-renders.
3. Makes user interactions smoother.
4. Improves application responsiveness.
5. Reduces unnecessary calculations.
6. Helps applications handle large amounts of data.
7. Improves the overall user experience.

## 1. React.memo()

`React.memo()` is a higher-order component used to prevent unnecessary re-rendering of functional components.

It remembers the previous rendered result and compares the component's previous props with its new props.

If the props have not changed, React can skip rendering that component.

### Syntax

```jsx
const MemoizedComponent = React.memo(Component);
```

### Example

```jsx
import React from "react";

const Student = React.memo(({ name }) => {
    console.log("Student Component Rendered");

    return <h2>Student: {name}</h2>;
});

export default Student;
```

### Important Points

- React.memo() works with functional components.
- It performs a shallow comparison of props by default.
- If props change, the component can re-render.
- It does not prevent re-rendering caused by the component's own state or consumed context changing.
- It is useful when a component renders frequently with unchanged props.
- It is an optimization, not a requirement for every component.

## 2. useMemo()

`useMemo()` is a React Hook used to memoize the result of an expensive calculation.

It stores the calculated value and recalculates it only when its dependencies change.

### Syntax

```jsx
const memoizedValue = useMemo(() => {
    return calculation;
}, [dependencies]);
```

### Example

```jsx
import { useMemo, useState } from "react";

function App() {
    const [count, setCount] = useState(0);
    const [number, setNumber] = useState(5);

    const result = useMemo(() => {
        console.log("Calculating...");

        return number * 10;
    }, [number]);

    return (
        <>
            <h2>Count: {count}</h2>
            <h2>Result: {result}</h2>

            <button onClick={() => setCount(count + 1)}>
                Increase Count
            </button>

            <button onClick={() => setNumber(number + 1)}>
                Increase Number
            </button>
        </>
    );
}

export default App;
```

### Important Points

- useMemo() memoizes a calculated value.
- It recalculates when its dependencies change.
- It can help avoid expensive repeated calculations.
- It should not be used for every calculation.
- It is different from React.memo().

## 3. useCallback()

`useCallback()` is a React Hook used to memoize a function.

It returns the same function reference between renders as long as its dependencies remain unchanged.

### Syntax

```jsx
const memoizedFunction = useCallback(() => {
    // Function logic
}, [dependencies]);
```

### Example

```jsx
import { useCallback, useState } from "react";

function App() {
    const [count, setCount] = useState(0);

    const handleClick = useCallback(() => {
        console.log("Button Clicked");
    }, []);

    return (
        <>
            <h2>Count: {count}</h2>

            <button onClick={() => setCount(count + 1)}>
                Increase Count
            </button>

            <button onClick={handleClick}>
                Click Me
            </button>
        </>
    );
}

export default App;
```

### Important Points

- useCallback() memoizes a function reference.
- It returns the same function while dependencies remain unchanged.
- It is useful when passing callbacks to memoized child components.
- It helps avoid unnecessary function-reference changes.
- It does not automatically prevent component re-renders.

## 4. Lazy Loading

Lazy Loading means loading a component only when it is required instead of loading everything immediately.

React provides:

- `React.lazy()`
- `Suspense`

### Syntax

```jsx
const Component = React.lazy(() => import("./Component"));

<Suspense fallback={<p>Loading...</p>}>
    <Component />
</Suspense>
```

### Example

```jsx
import { lazy, Suspense } from "react";

const About = lazy(() => import("./About"));

function App() {
    return (
        <Suspense fallback={<h2>Loading...</h2>}>
            <About />
        </Suspense>
    );
}

export default App;
```

### Important Points

- Lazy loading delays loading a component until it is rendered.
- React.lazy() loads components dynamically.
- Suspense displays fallback content while the component loads.
- Lazy-loaded components must be default exports when using this pattern.
- Lazy loading can reduce the initial JavaScript bundle size.

## 5. Code Splitting

Code Splitting means dividing a large JavaScript application into smaller files called chunks.

Instead of loading the entire application at once, the browser can load only the required chunks.

### Without Code Splitting

```text
React Application
       |
       v
Large JavaScript Bundle
       |
       v
Load Everything
```

### With Code Splitting

```text
React Application
       |
       v
Multiple JavaScript Chunks
       |
       |---- Home Chunk
       |
       |---- About Chunk
       |
       |---- Dashboard Chunk
       |
       v
Load Required Chunks
```

### Example

```jsx
import { lazy, Suspense } from "react";

const Home = lazy(() => import("./Home"));
const About = lazy(() => import("./About"));

function App() {
    return (
        <Suspense fallback={<p>Loading Page...</p>}>
            <Home />
            <About />
        </Suspense>
    );
}

export default App;
```

### Important Points

- Code splitting divides application code into smaller chunks.
- Dynamic imports are commonly used for code splitting.
- React.lazy() works with dynamic imports.
- Vite supports code splitting automatically when using dynamic imports.
- Code splitting can improve initial loading performance.

## React.memo() vs useMemo() vs useCallback()

| Feature | React.memo() | useMemo() | useCallback() |
|---|---|---|---|
| Type | Higher-order component | Hook | Hook |
| Purpose | Memoizes component rendering | Memoizes calculated value | Memoizes function reference |
| Works with | Components | Values | Functions |
| Prevents unnecessary work | Component rendering | Calculations | Function recreation |
| Dependency array | No | Yes | Yes |

## Best Practices

1. Avoid unnecessary state updates.
2. Use React.memo() for suitable frequently rendered components.
3. Use useMemo() for expensive calculations.
4. Use useCallback() when stable function references are useful.
5. Use lazy loading for large components and pages.
6. Use code splitting to reduce initial bundle size.
7. Avoid unnecessary use of optimization Hooks.
8. Keep component structures simple.
9. Use stable and unique keys when rendering lists.
10. Measure performance before optimizing.

## Common Mistakes

- Using useMemo() for every calculation.
- Using useCallback() without understanding dependencies.
- Assuming React.memo() prevents every re-render.
- Forgetting Suspense when using React.lazy().
- Lazy loading very small components without a good reason.
- Ignoring application performance measurements.

## Summary

Performance Optimization helps React applications run efficiently.

Important concepts:

- React.memo() - Memoizes a component.
- useMemo() - Memoizes a calculated value.
- useCallback() - Memoizes a function reference.
- Lazy Loading - Loads components when required.
- Code Splitting - Divides application code into smaller chunks.

These techniques help improve React application performance when used appropriately.