# 04 - Components

## What are Components?

Components are independent and reusable pieces of a React user interface.

They allow us to divide a large application into smaller parts.

For example, an e-commerce website can have:

- Navbar
- Header
- Sidebar
- Product Card
- Shopping Cart
- Footer

Each of these can be created as a separate React component.

### Example

```jsx
function Welcome() {
  return <h1>Welcome to React!</h1>;
}

export default Welcome;
```

Here:
- `Welcome` is the component name.
- `function` creates a JavaScript function.
- `return` specifies the UI.
- JSX describes what appears on the screen.

---

## 1. Functional Components

A Functional Component is a JavaScript function that returns JSX to describe a user interface.

Example:

```jsx
function Greeting() {
  return <h1>Hello, Crystal!</h1>;
}

export default Greeting;
```

### Rules of Functional Components

1. Component names must start with an uppercase letter.
2. A component should return a valid React node.
3. Components can contain JavaScript variables and expressions.
4. Components can be reused.
5. Components can receive data through props.

### Another Example

```jsx
function Header() {
  return <h1>My Website</h1>;
}

function Footer() {
  return <p>Copyright 2026</p>;
}

function App() {
  return (
    <div>
      <Header />
      <p>Welcome to my website!</p>
      <Footer />
    </div>
  );
}

export default App;
```

Here, `App` uses the `Header` and `Footer` components.

---

## 2. Component Structure

A React application is divided into multiple components.

Each component can have its own responsibility.

### Example Project Structure

```text
src/
│
├── App.jsx
│
├── components/
│   ├── Navbar.jsx
│   ├── Header.jsx
│   ├── Sidebar.jsx
│   └── Footer.jsx
│
└── pages/
    ├── Home.jsx
    └── About.jsx
```

### Responsibilities

| Component | Responsibility |
|---|---|
| Navbar | Displays navigation links |
| Header | Displays the page heading |
| Sidebar | Displays sidebar content |
| Footer | Displays footer information |
| Home | Displays the homepage |
| About | Displays the about page |

### Importing and Exporting Components

A component must be exported before another file can import it.

**Navbar.jsx**

```jsx
function Navbar() {
  return <h2>My Website</h2>;
}

export default Navbar;
```

**App.jsx**

```jsx
import Navbar from "./components/Navbar";

function App() {
  return (
    <div>
      <Navbar />
    </div>
  );
}

export default App;
```

### Default Export vs Named Export

**Default Export**

```jsx
function Header() {
  return <h1>Header</h1>;
}

export default Header;
```

Import:

```jsx
import Header from "./Header";
```

**Named Export**

```jsx
export function Header() {
  return <h1>Header</h1>;
}

export function Footer() {
  return <p>Footer</p>;
}
```

Import:

```jsx
import { Header, Footer } from "./Components";
```

---

## 3. Component Reusability

Component reusability means creating a component once and using it multiple times.

This reduces repeated code and makes applications easier to maintain.

### Example

```jsx
function UserCard() {
  return (
    <div>
      <h2>Crystal</h2>
      <p>Frontend Developer</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <UserCard />
      <UserCard />
      <UserCard />
    </div>
  );
}

export default App;
```

Here, we created `UserCard` once and reused it three times.

### Benefits of Reusability

1. Less repeated code.
2. Easier maintenance.
3. Consistent UI.
4. Better code organisation.
5. Faster development.

### Reusability with Different Data

A reusable component can also receive different data through props.

We will study props in the next chapter.

---

## 4. Component Composition

Component composition means combining smaller components to create larger and more complex components.

Instead of building an entire page inside one component, we combine smaller components.

### Example

```jsx
function Navbar() {
  return <h2>My Website</h2>;
}

function MainContent() {
  return <p>Welcome to my website!</p>;
}

function Footer() {
  return <p>Copyright 2026</p>;
}

function App() {
  return (
    <div>
      <Navbar />
      <MainContent />
      <Footer />
    </div>
  );
}

export default App;
```

Here:
- `Navbar` handles navigation.
- `MainContent` handles the main content.
- `Footer` handles the footer.
- `App` combines all three components.

### Benefits of Composition

- Separates responsibilities.
- Makes code easier to understand.
- Encourages reusable components.
- Helps organise large applications.

---

## 5. Component Tree

A Component Tree represents the hierarchical structure of components in a React application.

It shows how components are nested inside other components.

### Example

```jsx
function Navbar() {
  return <h2>Navbar</h2>;
}

function Sidebar() {
  return <p>Sidebar</p>;
}

function MainContent() {
  return <p>Main Content</p>;
}

function Footer() {
  return <p>Footer</p>;
}

function App() {
  return (
    <div>
      <Navbar />

      <div>
        <Sidebar />
        <MainContent />
      </div>

      <Footer />
    </div>
  );
}

export default App;
```

### Component Tree Diagram

```text
App
│
├── Navbar
│
├── div
│   ├── Sidebar
│   └── MainContent
│
└── Footer
```

### Parent and Child Components

**Parent Component:** A component that renders another component.

**Child Component:** A component rendered inside another component.

In the example:
- `App` is the parent of `Navbar`, `Sidebar`, `MainContent` and `Footer`.
- `Sidebar` and `MainContent` are children of the inner `div` in the JSX structure.

### Why is the Component Tree Important?

1. Helps understand application structure.
2. Shows parent-child relationships.
3. Helps organise components.
4. Makes debugging easier.
5. Helps understand how data can flow through an application.

---

## Quick Revision

- Components are reusable pieces of UI.
- Functional components are JavaScript functions that return React nodes.
- Component names start with uppercase letters.
- Components can be imported and exported.
- Reusability means using a component multiple times.
- Composition means combining smaller components.
- A Component Tree shows the hierarchy of components.
- Parent components render child components.