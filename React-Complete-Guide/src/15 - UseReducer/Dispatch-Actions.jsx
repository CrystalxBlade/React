
import { useReducer } from "react";

// Initial State
const initialState = 0;

// Reducer Function
function reducer(state, action) {
    switch (action.type) {
        case "ADD":
            return state + action.payload;

        case "SUBTRACT":
            return state - action.payload;

        case "MULTIPLY":
            return state * action.payload;

        case "RESET":
            return initialState;

        default:
            return state;
    }
}

function DispatchActions() {
    const [count, dispatch] = useReducer(reducer, initialState);

    return (
        <div>
            <h2>Dispatch and Actions</h2>

            <h3>Count: {count}</h3>

            <button
                onClick={() => dispatch({ type: "ADD", payload: 5 })}
            >
                Add 5
            </button>

            <button
                onClick={() => dispatch({ type: "SUBTRACT", payload: 3 })}
            >
                Subtract 3
            </button>

            <button
                onClick={() => dispatch({ type: "MULTIPLY", payload: 2 })}
            >
                Multiply by 2
            </button>

            <button
                onClick={() => dispatch({ type: "RESET" })}
            >
                Reset
            </button>
        </div>
    );
}

export default DispatchActions;
