# 03 - JSX

## What is JSX?

JSX stands for **JavaScript XML**.

It is a syntax extension for JavaScript that allows us to write HTML-like code inside JavaScript.

JSX makes React components easier to write and understand.

### Example without JSX

```jsx
import { createElement } from "react";

function Welcome() {
  return createElement(
    "h1",
    null,
    "Welcome to React!"
  );
}

export default Welcome;
```

### Example with JSX

```jsx
function Welcome() {
  return <h1>Welcome to React!</h1>;
}

export default Welcome;
```

Both examples create the same heading.

JSX is easier to read and write.

---

## Why do we use JSX?

1. Makes UI code easier to read.
2. Allows us to write HTML-like syntax inside JavaScript.
3. Makes React components easier to understand.
4. Allows JavaScript expressions inside the UI.
5. Helps developers describe the structure of a user interface.

---

## Rules of JSX

### 1. Return a Single Parent Element

A component must return one enclosing JSX element.

Incorrect:

```jsx
function App() {
  return (
    <h1>Hello</h1>
    <p>Welcome to React</p>
  );
}
```

Correct:

```jsx
function App() {
  return (
    <div>
      <h1>Hello</h1>
      <p>Welcome to React</p>
    </div>
  );
}
```

We can also use React Fragments instead of an extra `div`.

### 2. Close Every Tag

In JSX, every element must be properly closed.

Incorrect:

```jsx
<img src="photo.png">
```

Correct:

```jsx
<img src="photo.png" />
```

### 3. Use camelCase for Most JSX Attributes

HTML attributes are sometimes written differently in JSX.

HTML:

```html
<button onclick="handleClick()">Click</button>
```

JSX:

```jsx
<button onClick={handleClick}>Click</button>
```

Examples:

| HTML | JSX |
|---|---|
| `onclick` | `onClick` |
| `onchange` | `onChange` |
| `tabindex` | `tabIndex` |
| `class` | `className` |
| `for` | `htmlFor` |

### 4. Use className Instead of class

In JSX, use `className` to assign CSS classes.

```jsx
function App() {
  return <h1 className="heading">Hello React</h1>;
}
```

### 5. JavaScript Expressions Use Curly Braces

Use `{}` to insert JavaScript expressions inside JSX.

```jsx
function App() {
  const name = "Crystal";

  return <h1>Hello, {name}!</h1>;
}
```

### 6. Comments in JSX

Use JavaScript-style comments inside curly braces.

```jsx
function App() {
  return (
    <div>
      {/* This is a JSX comment */}
      <h1>Hello React</h1>
    </div>
  );
}
```

---

## Expressions in JSX

JSX allows JavaScript expressions inside curly braces `{}`.

Examples:

### Variables

```jsx
const name = "Crystal";

<h1>Hello {name}</h1>
```

### Mathematical Expressions

```jsx
<p>Result: {10 + 20}</p>
```

### Function Calls

```jsx
function greet() {
  return "Welcome!";
}

<p>{greet()}</p>
```

### Ternary Operator

```jsx
const isLoggedIn = true;

<p>{isLoggedIn ? "Welcome back!" : "Please login"}</p>
```

### Array Methods

```jsx
const games = ["Tekken", "Elden Ring", "Silksong"];

<ul>
  {games.map((game) => (
    <li key={game}>{game}</li>
  ))}
</ul>
```

### Important

JavaScript statements such as `if`, `for` and `while` cannot be placed directly inside JSX curly braces.

Use expressions such as ternary operators and `.map()` inside JSX, or write statements outside the returned JSX.

---

## JSX Attributes

Attributes provide additional information or settings to JSX elements.

Example:

```jsx
<img
  src="/profile.png"
  alt="Profile"
  width="200"
/>
```

### Common JSX Attributes

| Attribute | Purpose |
|---|---|
| `className` | Assigns a CSS class |
| `id` | Assigns a unique ID |
| `src` | Specifies an image source |
| `alt` | Provides alternative image text |
| `href` | Specifies a link destination |
| `onClick` | Handles click events |
| `style` | Applies inline CSS |
| `disabled` | Disables an element |

### Dynamic Attributes

We can use JavaScript variables inside attributes.

```jsx
const imageUrl = "/profile.png";

<img src={imageUrl} alt="Profile" />
```

### Inline Styles

In JSX, inline styles are written using JavaScript objects.

```jsx
<h1 style={{ color: "blue", fontSize: "30px" }}>
  Hello React
</h1>
```

Notice:
- CSS properties use camelCase.
- CSS values are usually strings.
- The outer `{}` inserts a JavaScript expression.
- The inner `{}` creates the style object.

---

## React Fragments

A Fragment lets us group multiple JSX elements without adding an extra DOM element.

### Without Fragment

```jsx
function App() {
  return (
    <div>
      <h1>Hello</h1>
      <p>Welcome to React</p>
    </div>
  );
}
```

The `div` becomes an additional DOM element.

### With Fragment

```jsx
function App() {
  return (
    <>
      <h1>Hello</h1>
      <p>Welcome to React</p>
    </>
  );
}
```

The Fragment groups the elements without creating an additional DOM element.

### Explicit Fragment Syntax

```jsx
import { Fragment } from "react";

function App() {
  return (
    <Fragment>
      <h1>Hello</h1>
      <p>Welcome to React</p>
    </Fragment>
  );
}

export default App;
```

### When should we use Fragments?

- When returning multiple elements.
- When we don't want unnecessary `div` elements.
- When keeping the DOM structure clean.

### Important

The short syntax `<>...</>` cannot receive a key prop.

When rendering a list of grouped elements that needs a key, use the explicit `<Fragment key={...}>` syntax.

---

## Quick Revision

- JSX stands for JavaScript XML.
- JSX allows HTML-like syntax inside JavaScript.
- JSX must have one enclosing parent element.
- Every JSX tag must be properly closed.
- Use `className` instead of `class`.
- Use camelCase for most JSX event attributes.
- Use `{}` to insert JavaScript expressions.
- JSX attributes can receive dynamic values.
- Inline styles use JavaScript objects.
- Fragments group elements without adding extra DOM nodes.