
import { useReducer } from "react";

// Initial State
const initialState = 0;

// Reducer Function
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

function UseReducerBasics() {
    const [count, dispatch] = useReducer(reducer, initialState);

    return (
        <div>
            <h2>useReducer Basics</h2>

            <h3>Count: {count}</h3>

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

export default UseReducerBasics;
