# React Events

## 1. What are Events?

An **event** is an action performed by a user or the browser.

Examples:
- Clicking a button.
- Typing inside an input field.
- Submitting a form.
- Moving the mouse.
- Pressing a keyboard key.
- Selecting an option.

React allows us to handle these events using event handler functions.

## 2. Handling Events in React

React uses camelCase event names.

For example:

HTML:
```html
<button onclick="handleClick()">Click Me</button>
```

React:
```jsx
<button onClick={handleClick}>Click Me</button>
```

Notice:
- React uses `onClick`, not `onclick`.
- We pass a function reference using `{}`.
- We do not call the function immediately with `()`.

## 3. Click Events

The `onClick` event runs a function when an element is clicked.

```jsx
function handleClick() {
  alert("Button clicked!");
}

<button onClick={handleClick}>Click Me</button>
```

You can also use an inline arrow function:

```jsx
<button onClick={() => alert("Hello!")}>
  Click Me
</button>
```

## 4. Passing Arguments to Event Handlers

You can pass arguments using an arrow function.

```jsx
function greet(name) {
  alert(`Hello, ${name}!`);
}

<button onClick={() => greet("Blade")}>
  Greet
</button>
```

The arrow function prevents `greet()` from executing during rendering.

## 5. Event Object

React automatically passes an event object to an event handler.

```jsx
function handleClick(event) {
  console.log(event);
}

<button onClick={handleClick}>Click Me</button>
```

The event object contains information about the event.

Useful properties:
- `event.target`: The element where the event originated.
- `event.currentTarget`: The element whose handler is currently running.
- `event.type`: The event type.

## 6. Input Events

The `onChange` event is commonly used to detect changes in input fields.

```jsx
function handleChange(event) {
  console.log(event.target.value);
}

<input type="text" onChange={handleChange} />
```

### Using State with Inputs

```jsx
const [name, setName] = useState("");

<input
  value={name}
  onChange={(event) => setName(event.target.value)}
/>
```

Here:
- `value` displays the current state.
- `onChange` updates the state when the user types.

This is an example of a **controlled input**.

## 7. Form Events

The `onSubmit` event handles form submission.

```jsx
function handleSubmit(event) {
  event.preventDefault();

  alert("Form submitted!");
}

<form onSubmit={handleSubmit}>
  <button type="submit">Submit</button>
</form>
```

### What is preventDefault()?

`event.preventDefault()` stops the browser's default behavior.

For forms, it prevents the browser from performing its normal page navigation or reload when submitting.

## 8. Event Propagation

Event propagation describes how an event travels through the DOM.

There are three commonly discussed phases:

1. **Capturing phase:** The event travels from the outer elements toward the target.
2. **Target phase:** The event reaches the element that triggered it.
3. **Bubbling phase:** The event travels back outward through its ancestors.

### Event Bubbling

By default, many events bubble from the target element to its parent elements.

Example:

```jsx
<div onClick={() => console.log("Parent clicked")}>
  <button onClick={() => console.log("Button clicked")}>
    Click Me
  </button>
</div>
```

Clicking the button logs:

```text
Button clicked
Parent clicked
```

### stopPropagation()

Use `event.stopPropagation()` to stop an event from continuing through the propagation path.

```jsx
function handleButtonClick(event) {
  event.stopPropagation();

  console.log("Button clicked");
}
```

### Event Capturing

You can listen during the capturing phase by using `Capture` in the event prop name.

```jsx
<div onClickCapture={() => console.log("Parent capture")}>
  <button onClick={() => console.log("Button clicked")}>
    Click Me
  </button>
</div>
```

## 9. Common React Events

| Event | Purpose |
|---|---|
| `onClick` | Mouse click |
| `onChange` | Input value changes |
| `onSubmit` | Form submission |
| `onDoubleClick` | Double click |
| `onMouseEnter` | Mouse enters an element |
| `onMouseLeave` | Mouse leaves an element |
| `onKeyDown` | Keyboard key pressed |
| `onKeyUp` | Keyboard key released |
| `onFocus` | Element receives focus |
| `onBlur` | Element loses focus |

## 10. Quick Revision

- Events allow React components to respond to user actions.
- React event names use camelCase.
- Pass functions to event props.
- Use `onClick` for clicks.
- Use `onChange` to handle input changes.
- Use `onSubmit` to handle form submission.
- Use `event.preventDefault()` to prevent default browser behavior.
- Events can propagate through capturing and bubbling phases.
- Use `event.stopPropagation()` to stop propagation.