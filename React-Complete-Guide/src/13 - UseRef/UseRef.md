
# React useRef Hook

## 1. What is useRef?

- `useRef` is a React Hook used to store a value that persists between renders.
- It returns a mutable object containing a `current` property.
- Changing `ref.current` does not cause a component to re-render.
- Unlike state, refs can be updated without triggering a UI update.

## 2. Syntax

```jsx
import { useRef } from "react";

const myRef = useRef(initialValue);
```

## 3. Important Features

- Stores values between renders.
- Does not trigger re-render when updated.
- Can access and interact with DOM elements.
- Can store previous values.
- Each component gets its own ref.
- The initial value is used only during the first render.

## 4. useRef vs useState

| useRef | useState |
|---|---|
| Stores mutable values | Stores component state |
| Does not trigger re-render | Triggers re-render |
| Access value using `.current` | Access value directly |
| Useful for DOM access | Useful for UI updates |

## 5. Common Use Cases

1. Accessing DOM elements.
2. Focusing input fields.
3. Storing previous values.
4. Keeping mutable values between renders.
5. Storing timer IDs.
6. Tracking values without re-rendering.

## 6. Important Notes

- Always access the stored value through `.current`.
- Changing `.current` does not update the UI.
- Do not read or write refs during rendering except for predictable initialization.
- Use state when a value needs to appear in the UI and update reactively.

## 7. Related Files

- `UseRef-Basics.jsx`
- `Accessing-DOM.jsx`
- `Storing-Previous-Values.jsx`
- `UseRef-Examples.jsx`
