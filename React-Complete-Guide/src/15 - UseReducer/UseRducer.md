
# React useReducer Hook

## 1. What is useReducer?

- `useReducer` is a React Hook used to manage component state.
- It is especially useful when state logic becomes complex.
- It allows us to manage state using a reducer function.
- It provides a structured way to update state based on actions.

## 2. Syntax

```jsx
import { useReducer } from "react";

const [state, dispatch] = useReducer(reducer, initialState);
```

### Explanation

- `state`: Stores the current state.
- `dispatch`: Function used to send actions to the reducer.
- `reducer`: Function that determines how the state changes.
- `initialState`: Initial value of the state.

## 3. What is a Reducer Function?

- A reducer is a function that receives the current state and an action.
- It decides how to update the state.
- It returns the new state.

Syntax:

```jsx
function reducer(state, action) {
    switch (action.type) {
        case "INCREMENT":
            return state + 1;

        case "DECREMENT":
            return state - 1;

        default:
            return state;
    }
}
```

## 4. What are Actions?

- Actions describe what should happen to the state.
- An action is usually an object.
- It commonly contains a `type` property.
- It can also contain additional data called a payload.

Example:

```jsx
{ type: "INCREMENT" }
```

Example with payload:

```jsx
{ type: "ADD", payload: 10 }
```

## 5. What is Dispatch?

- `dispatch` is a function returned by `useReducer`.
- It sends an action to the reducer.
- The reducer processes the action and returns the updated state.
- React then renders the component with the new state.

Example:

```jsx
dispatch({ type: "INCREMENT" });
```

## 6. How useReducer Works

1. User performs an action.
2. The component calls `dispatch()`.
3. Dispatch sends an action to the reducer.
4. The reducer receives the current state and action.
5. The reducer returns the new state.
6. React updates the component.

## 7. Complete Example

```jsx
import { useReducer } from "react";

const initialState = 0;

function reducer(state, action) {
    switch (action.type) {
        case "INCREMENT":
            return state + 1;

        case "DECREMENT":
            return state - 1;

        case "RESET":
            return initialState;

        default:
            return state;
    }
}

function App() {
    const [count, dispatch] = useReducer(reducer, initialState);

    return (
        <div>
            <h2>Count: {count}</h2>

            <button onClick={() => dispatch({ type: "INCREMENT" })}>
                Increment
            </button>

            <button onClick={() => dispatch({ type: "DECREMENT" })}>
                Decrement
            </button>

            <button onClick={() => dispatch({ type: "RESET" })}>
                Reset
            </button>
        </div>
    );
}

export default App;
```

## 8. useReducer vs useState

| useState | useReducer |
|---|---|
| Manages component state | Manages component state |
| Uses a setter function | Uses dispatch and reducer |
| Simple state updates | Complex state logic |
| Easier for simple values | Useful for related state transitions |
| Logic often stays in component | Update logic is separated into reducer |

## 9. When to Use useReducer?

Use `useReducer` when:

1. State contains multiple related values.
2. State updates involve complex logic.
3. Several actions can modify the same state.
4. You want to separate state logic from UI components.
5. Managing state with multiple useState calls becomes difficult.

## 10. Important Notes

- `useReducer` must be called at the top level of a component or custom Hook.
- Reducer functions should be pure.
- Never directly mutate the existing state.
- Always return the new state.
- Actions describe what happened.
- Dispatch sends actions to the reducer.
- Unknown actions should return the existing state.
- `useReducer` can work with objects and arrays.

## 11. Related Files

- `UseReducer-Basics.jsx`
- `Reducer-Function.jsx`
- `Dispatch-Actions.jsx`
- `UseReducer-Examples.js`
