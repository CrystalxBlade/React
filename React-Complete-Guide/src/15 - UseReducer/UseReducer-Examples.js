
import { useReducer } from "react";

// Initial State
const initialState = {
    items: [],
    total: 0
};

// Reducer Function
function cartReducer(state, action) {
    switch (action.type) {
        case "ADD_ITEM": {
            const updatedItems = [...state.items, action.payload];

            return {
                ...state,
                items: updatedItems,
                total: state.total + action.payload.price
            };
        }

        case "REMOVE_ITEM": {
            const itemToRemove = state.items.find(
                item => item.id === action.payload
            );

            if (!itemToRemove) {
                return state;
            }

            return {
                ...state,
                items: state.items.filter(
                    item => item.id !== action.payload
                ),
                total: state.total - itemToRemove.price
            };
        }

        case "CLEAR_CART":
            return initialState;

        default:
            return state;
    }
}

// Shopping Cart Component
function UseReducerExamples() {
    const [cart, dispatch] = useReducer(cartReducer, initialState);

    const products = [
        { id: 1, name: "Keyboard", price: 1500 },
        { id: 2, name: "Mouse", price: 800 },
        { id: 3, name: "Headphones", price: 2000 }
    ];

    return (
        <div>
            <h2>Shopping Cart</h2>

            <h3>Available Products</h3>

            {products.map(product => (
                <div key={product.id}>
                    <p>
                        {product.name} - ₹{product.price}
                    </p>

                    <button
                        onClick={() =>
                            dispatch({
                                type: "ADD_ITEM",
                                payload: product
                            })
                        }
                    >
                        Add to Cart
                    </button>
                </div>
            ))}

            <hr />

            <h3>Your Cart</h3>

            {cart.items.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                cart.items.map((item, index) => (
                    <div key={`${item.id}-${index}`}>
                        <p>
                            {item.name} - ₹{item.price}
                        </p>

                        <button
                            onClick={() =>
                                dispatch({
                                    type: "REMOVE_ITEM",
                                    payload: index
                                })
                            }
                        >
                            Remove
                        </button>
                    </div>
                ))
            )}

            <h3>Total: ₹{cart.total}</h3>

            <button onClick={() => dispatch({ type: "CLEAR_CART" })}>
                Clear Cart
            </button>
        </div>
    );
}

export default UseReducerExamples;
