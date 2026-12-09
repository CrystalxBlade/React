# React State

## 1. What is State?

**State** is data that a React component remembers and can update over time.

When state changes, React renders the component again so the UI can display the updated information.

For example:
- A counter remembering its current number.
- A login form remembering the entered username.
- A shopping cart remembering selected products.
- A like button remembering whether it has been liked.

### Why do we need State?

Imagine creating a counter using a normal JavaScript variable:

```jsx
let count = 0;

function Counter() {
  function increaseCount() {
    count = count + 1;
    console.log(count);
  }

  return (
    <button onClick={increaseCount}>
      Count: {count}
    </button>
  );
}
```

The variable changes, but React does not automatically know that it should update the UI.

State solves this problem.

## 2. What is useState?

`useState` is a React Hook that allows functional components to store and update state.

### Syntax

```jsx
const [state, setState] = useState(initialValue);
```

It returns an array containing two values:

1. **State variable:** The current value.
2. **Setter function:** The function used to update that value.

Example:

```jsx
const [count, setCount] = useState(0);
```

- `count` stores the current value.
- `setCount` updates the value.
- `0` is the initial value.

## 3. Updating State

We update state by calling its setter function.

```jsx
setCount(10);
```

We can also update it using the previous state:

```jsx
setCount(previousCount => previousCount + 1);
```

This is especially useful when the next state depends on the previous state.

## 4. State vs Normal Variables

| Normal Variable | State |
|---|---|
| Stores ordinary JavaScript data | Stores component data |
| Changing it does not trigger a React render | Updating it schedules a React render |
| Does not persist as component state between renders | React remembers it between renders |

## 5. State Updates

React state behaves like a snapshot of the current render.

Calling a setter does not immediately change the state variable inside the currently running function.

Example:

```jsx
function handleClick() {
  setCount(count + 1);

  console.log(count);
}
```

The console shows the value from the current render, not the newly requested value.

React processes the update and renders the component with the new state.

### Functional Updates

When the next value depends on the previous value, use a function:

```jsx
setCount(previousCount => previousCount + 1);
```

This is useful for multiple updates based on the same state.

## 6. State with Arrays

You can store arrays in state.

```jsx
const [games, setGames] = useState([
  "Elden Ring",
  "Tekken 8"
]);
```

### Adding an item

Use the spread operator:

```jsx
setGames(previousGames => [
  ...previousGames,
  "Hollow Knight"
]);
```

### Removing an item

Use `filter()`:

```jsx
setGames(previousGames =>
  previousGames.filter(game => game !== "Tekken 8")
);
```

### Important

Do not directly modify the existing state array.

Avoid:

```jsx
games.push("Hollow Knight");
setGames(games);
```

Instead, create a new array.

## 7. State with Objects

You can also store objects in state.

```jsx
const [user, setUser] = useState({
  name: "Blade",
  age: 24,
  city: "Delhi"
});
```

### Updating an object property

Use the spread operator to copy the existing properties and change the required one:

```jsx
setUser(previousUser => ({
  ...previousUser,
  city: "Noida"
}));
```

The spread operator preserves the other properties.

### Important

Avoid directly changing an object stored in state:

```jsx
user.city = "Noida";
setUser(user);
```

Instead, create a new object.

## 8. State Immutability

In React, you should treat arrays and objects stored in state as **read-only**.

Do not directly modify them.

Instead:
- Use spread syntax to create updated arrays and objects.
- Use `map()` to update an array item.
- Use `filter()` to remove array items.
- Use setter functions to update state.

## 9. When Should You Use State?

Use state when a component needs to remember information that can change and affect what appears on the screen.

Examples:
- Counter values.
- Form inputs.
- Login status.
- Selected tabs.
- Shopping cart items.
- Dark/light theme.
- Dropdown visibility.

## 10. Quick Revision

- State stores information inside a component.
- `useState` is a React Hook.
- The setter function requests a state update.
- Updating state causes React to render the component again.
- State is a snapshot for each render.
- Use functional updates when the next value depends on the previous value.
- Never directly mutate arrays or objects stored in state.
- Hooks must be called at the top level of components or custom Hooks.