# State Management Rules

React state follows some important rules. Understanding these rules will help you avoid bugs.

## 1. Never Directly Modify State

Do not change a state variable directly.

Incorrect:

```jsx
count = count + 1;
```

Correct:

```jsx
setCount(count + 1);
```

Always use the setter function returned by `useState`.

## 2. Treat Arrays as Read-Only

Avoid methods that mutate the existing state array.

Incorrect:

```jsx
games.push("Silksong");
setGames(games);
```

Correct:

```jsx
setGames(previousGames => [
  ...previousGames,
  "Silksong"
]);
```

Useful array methods:

| Operation | Method |
|---|---|
| Add an item | Spread syntax |
| Remove an item | `filter()` |
| Update an item | `map()` |
| Find an item | `find()` |
| Check an item | `includes()` |

## 3. Treat Objects as Read-Only

Incorrect:

```jsx
user.city = "Noida";
setUser(user);
```

Correct:

```jsx
setUser(previousUser => ({
  ...previousUser,
  city: "Noida"
}));
```

## 4. Use Functional Updates When Needed

When the next state depends on the previous state, use a function.

```jsx
setCount(previousCount => previousCount + 1);
```

This helps when multiple updates are queued.

## 5. State Is a Snapshot

State does not change inside the currently executing function after you call its setter.

```jsx
function handleClick() {
  setCount(count + 1);

  console.log(count);
}
```

The console logs the value from the current render.

React processes the update and renders the component with the new value.

## 6. Do Not Call Hooks Conditionally

Incorrect:

```jsx
if (isLoggedIn) {
  const [count, setCount] = useState(0);
}
```

Correct:

```jsx
const [count, setCount] = useState(0);

if (isLoggedIn) {
  // Conditional logic is fine here.
}
```

Hooks must be called at the top level of a React function component or custom Hook.

## 7. Do Not Call State Setters During Rendering

Avoid calling a setter directly in the component body:

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  setCount(count + 1); // Incorrect

  return <h2>{count}</h2>;
}
```

This can cause repeated renders.

Call setters in event handlers or other appropriate callbacks instead.

## 8. State Updates May Be Batched

React can group multiple state updates to reduce unnecessary rendering.

For example:

```jsx
function handleClick() {
  setCount(previousCount => previousCount + 1);
  setCount(previousCount => previousCount + 1);
  setCount(previousCount => previousCount + 1);
}
```

These updates can be processed together, and the final count increases by 3.

## Quick Revision

- Never modify state directly.
- Always use the setter function.
- Treat arrays and objects as read-only.
- Use spread syntax to create updated arrays and objects.
- Use functional updates when the next value depends on the previous value.
- Call Hooks only at the top level.
- Do not call state setters during normal rendering.