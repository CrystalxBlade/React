# 01 - Introduction to React

## What is React?

React is a JavaScript library used to build user interfaces (UI), especially for web applications.

It was developed by Facebook (now Meta).

React allows developers to build websites using small, reusable pieces called **components**.

### Important features of React

1. **Component-Based Architecture:** Build a user interface using small, reusable components.
2. **Reusable Code:** Write a component once and use it in multiple places.
3. **Declarative UI:** Describe what the interface should look like, and React updates it when data changes.
4. **Virtual DOM:** React uses an in-memory representation of the UI to help update the actual DOM efficiently.
5. **One-Way Data Flow:** Data generally flows from parent components to child components through props.
6. **Hooks:** Special React functions that let components use features such as state and effects.

### What is a component?

A component is an independent, reusable piece of a user interface.

Examples:

- Navbar
- Sidebar
- Header
- Footer
- Login Form
- Product Card
- Profile Card

### React Example

```jsx
function Welcome() {
  return <h1>Welcome to React!</h1>;
}

export default Welcome;
```

Here:
- `function Welcome()` creates a component.
- `return` specifies what the component displays.
- `<h1>` is JSX.
- `export default` allows other files to import this component.

### Where is React used?

- Social media applications
- E-commerce websites
- Dashboards
- Streaming platforms
- Chat applications
- Management systems

Examples of products built using React include parts of Facebook, Instagram and Netflix.

---

## Why React?

React makes it easier to build and maintain complex user interfaces.

### Main advantages

1. **Reusable Components:** Reuse the same UI components across different pages.
2. **Easy to Maintain:** Divide a large application into smaller components.
3. **Efficient UI Updates:** React manages UI updates when application data changes.
4. **Large Community:** Many developers use React, so learning resources and community support are widely available.
5. **Rich Ecosystem:** Many libraries and tools are available for routing, styling, testing and state management.
6. **Flexible:** React can be used with different backend technologies, including ASP.NET Core.

### Example

Imagine building an e-commerce website.

Without components, you might repeat the same navbar code on every page.

With React, you can create one Navbar component and reuse it.

```jsx
function Navbar() {
  return (
    <nav>
      <h2>My Store</h2>
    </nav>
  );
}

export default Navbar;
```

Now you can import and reuse `Navbar` wherever needed.

---

## SPA vs MPA

### What is SPA?

SPA stands for **Single Page Application**.

A SPA loads one main HTML page and updates the displayed content as the user interacts with the application.

It does not normally reload the entire page when navigating between application views.

Examples:
- Gmail
- Google Maps
- Many modern social media applications

### What is MPA?

MPA stands for **Multi Page Application**.

An MPA consists of multiple pages. When the user navigates to another page, the browser typically requests a new HTML document from the server.

Examples:
- Traditional news websites
- Traditional shopping websites
- Many older websites

### Difference between SPA and MPA

| SPA | MPA |
|---|---|
| Single main HTML page | Multiple HTML pages |
| Updates content without a full page reload during normal navigation | Usually loads a new document during navigation |
| Often provides a smooth app-like experience | Traditional page navigation |
| Commonly uses client-side routing | Commonly uses server-side routing |
| Can require more JavaScript initially | Can load page-specific resources |

### Simple example

Imagine an online shopping website.

**SPA:**
- Open the website.
- Click Products.
- Product content changes without a full document reload.
- Click Cart.
- Cart content appears.

**MPA:**
- Open the website.
- Click Products.
- Browser loads another page.
- Click Cart.
- Browser loads another page.

### Important

React is commonly used to build SPAs, but React itself does not force every application to be a SPA. React can also be used in other rendering architectures.

---

## React Ecosystem

The React ecosystem includes libraries, frameworks and tools that help developers build complete applications.

### 1. Core React

| Technology | Purpose |
|---|---|
| React | Build user interfaces |
| React DOM | Display React components in the browser |
| JSX | Write HTML-like syntax inside JavaScript |

### 2. Development Tools

| Tool | Purpose |
|---|---|
| Node.js | Run JavaScript outside the browser and support development tools |
| npm | Install and manage packages |
| Vite | Create and run React development projects |
| VS Code | Code editor |
| React Developer Tools | Inspect React components in the browser |

### 3. Routing

| Library | Purpose |
|---|---|
| React Router | Navigate between pages and views |

### 4. Styling

| Technology | Purpose |
|---|---|
| CSS | Style React components |
| CSS Modules | Scope CSS styles to individual modules |
| Tailwind CSS | Utility-first CSS framework |
| Bootstrap | CSS framework with ready-made UI styles |

### 5. State Management

| Library | Purpose |
|---|---|
| Context API | Share data between components |
| Redux Toolkit | Manage application-wide state |
| Zustand | Lightweight state management |

### 6. API Communication

| Technology | Purpose |
|---|---|
| Fetch API | Send HTTP requests |
| Axios | Library for making HTTP requests |

### 7. Testing

| Tool | Purpose |
|---|---|
| Vitest | Run JavaScript tests |
| React Testing Library | Test React components |
| Playwright | Test applications in a real browser |

### 8. Backend Integration

React can communicate with backend technologies through APIs.

Examples:
- ASP.NET Core Web API
- Node.js
- Django
- Spring Boot

**Remember:** React handles the frontend UI. A backend can handle business logic, authentication, database operations and other server-side responsibilities.

---

## Quick Revision

- React is a JavaScript library for building user interfaces.
- Components are reusable pieces of UI.
- JSX lets us write HTML-like syntax in JavaScript.
- React uses a component-based architecture.
- SPA means Single Page Application.
- MPA means Multi Page Application.
- Vite is a development tool used to create and run React projects.
- React can connect to different backend technologies through APIs.

