# Introduction to React Hooks

## What Are React Hooks?

React Hooks are special JavaScript functions that allow functional components to use React features such as state, context, references, and side effects.

Before Hooks were introduced, developers mainly used class components to manage state and lifecycle methods.

Hooks made it possible to use these features inside functional components.

## History of React Hooks

React Hooks were introduced in React 16.8, released in February 2019.

Before Hooks:
- State management was mainly handled using class components.
- Lifecycle methods were used to manage component behavior.
- Reusing stateful logic between components was more difficult.

After Hooks:
- Functional components can manage state.
- Side effects can be handled using Hooks.
- Stateful logic can be reused through custom Hooks.
- Components can be written with less class-related complexity.

## Why Were Hooks Introduced?

Hooks were introduced to solve several problems in React development.

### 1. Managing State in Functional Components

Previously, functional components could not use React's built-in component state.

With `useState`, functional components can now manage and update state.

### 2. Handling Side Effects

Hooks such as `useEffect` allow components to synchronize with external systems, including APIs, timers, and browser events.

### 3. Reusing Logic

Custom Hooks allow developers to share stateful logic between multiple components.

### 4. Simplifying Components

Hooks reduce the need for class components and make it easier to organize related logic.

## Functional Components Before and After Hooks

### Before Hooks

Functional components were mainly used to display UI without managing their own state.

```jsx
function Welcome() {
    return <h1>Welcome to React!</h1>;
}

export default Welcome;
```

### After Hooks

Functional components can now manage state using Hooks.

```jsx
import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h2>Count: {count}</h2>

            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}

export default Counter;
```

## Benefits of React Hooks

- **Simpler Code:** Reduces the need for class components.
- **State Management:** Allows functional components to manage state.
- **Reusability:** Makes sharing component logic easier.
- **Better Organization:** Related logic can be grouped together.
- **Flexibility:** Provides access to different React features.

## Important Points

- Hooks were introduced in React 16.8.
- Hooks are special JavaScript functions.
- Hooks allow functional components to use React features.
- Hooks can be built-in or custom.
- Hooks must follow the Rules of Hooks.

## Conclusion

React Hooks changed the way developers build React applications. They made functional components more powerful, simplified state management, and introduced better ways to reuse component logic.