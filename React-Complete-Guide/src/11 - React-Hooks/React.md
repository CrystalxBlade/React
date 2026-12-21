# 11. React Hooks

## Introduction

React Hooks are special JavaScript functions that allow functional components to use React features such as state, context, references, and side effects.

Hooks were introduced in React 16.8 to make functional components more powerful and reusable.

## Topics Covered

1. Introduction to Hooks
2. Rules of Hooks
3. Built-in Hooks
4. Creating Custom Hooks

## What Can Hooks Do?

- Manage component state.
- Handle side effects.
- Access context values.
- Reference DOM elements.
- Manage complex state logic.
- Optimize component performance.
- Reuse stateful logic between components.

## Types of Hooks

### 1. Built-in Hooks

React provides built-in Hooks for handling different tasks.

| Hook | Purpose |
|---|---|
| `useState` | Manages component state. |
| `useEffect` | Synchronizes components with external systems. |
| `useContext` | Accesses context values. |
| `useRef` | Stores references and mutable values. |
| `useReducer` | Manages complex state logic. |
| `useMemo` | Caches calculated values. |
| `useCallback` | Caches function definitions. |
| `useId` | Generates unique IDs. |

### 2. Custom Hooks

Custom Hooks are reusable JavaScript functions that allow developers to share stateful logic between components.

Examples:
- `useCounter()`
- `useToggle()`
- `useFetch()`
- `useLocalStorage()`

## Important Rules

1. Only call Hooks at the top level.
2. Never call Hooks inside conditions, loops, or nested functions.
3. Only call Hooks inside React function components or custom Hooks.

## Key Takeaways

- Hooks allow functional components to use React features.
- Hooks were introduced in React 16.8.
- Every Hook follows specific rules.
- Custom Hooks help reuse component logic.
- Hook names generally begin with `use`.

## Conclusion

React Hooks simplify component development by providing reusable ways to manage state, handle side effects, and access other React features without requiring class components.