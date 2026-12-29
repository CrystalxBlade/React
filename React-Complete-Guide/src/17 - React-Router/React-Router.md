
# React Router

## 1. What is React Router?

- React Router is a library used for navigation in React applications.
- It allows us to create multiple pages or views.
- Users can navigate between pages without completely reloading the browser.
- It supports dynamic routes, nested routes, navigation and URL parameters.

## 2. Why Do We Need React Router?

A normal React application initially renders its components inside a single HTML page.

React Router helps us create different views such as:

- Home Page
- About Page
- Contact Page
- Profile Page
- Products Page
- Login Page

Example URLs:

```text
/
 /about
 /contact
 /profile
 /products
```

## 3. Installing React Router

Install React Router using npm:

```bash
npm install react-router-dom
```

Import the required components:

```jsx
import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";
```

## 4. BrowserRouter

- BrowserRouter enables client-side routing using the browser's History API.
- It provides routing functionality to components inside it.
- Usually, it wraps the application at the root level.

Example:

```jsx
import { BrowserRouter } from "react-router-dom";

function App() {
    return (
        <BrowserRouter>
            <h1>My React Application</h1>
        </BrowserRouter>
    );
}

export default App;
```

## 5. Routes and Route

- Routes acts as a container for route definitions.
- Route defines which component should render for a particular URL.
- The `path` property defines the URL.
- The `element` property defines the component to display.

Example:

```jsx
import {
    Routes,
    Route
} from "react-router-dom";

<Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
</Routes>
```

## 6. Link

- Link is used to navigate between pages.
- It prevents a full browser page reload.
- It works similarly to an HTML anchor element.

Example:

```jsx
import { Link } from "react-router-dom";

<Link to="/about">About</Link>
```

## 7. NavLink

- NavLink is similar to Link.
- It can identify whether its destination is currently active.
- It is commonly used for navigation bars.

Example:

```jsx
import { NavLink } from "react-router-dom";

<NavLink
    to="/about"
    className={({ isActive }) =>
        isActive ? "active" : ""
    }
>
    About
</NavLink>
```

## 8. useNavigate

- useNavigate is a React Router Hook.
- It allows navigation through JavaScript.
- It is useful after form submission, login or button clicks.

Example:

```jsx
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();

    return (
        <button onClick={() => navigate("/about")}>
            Go to About
        </button>
    );
}
```

## 9. useParams

- useParams is used to access dynamic URL parameters.
- It returns an object containing the matched route parameters.

Example URL:

```text
/users/101
```

Route:

```jsx
<Route path="/users/:id" element={<User />} />
```

Component:

```jsx
import { useParams } from "react-router-dom";

function User() {
    const { id } = useParams();

    return <h2>User ID: {id}</h2>;
}
```

## 10. Nested Routes

- Nested routes allow us to place routes inside other routes.
- They help organize related pages.
- The parent component uses Outlet to display its child route.

Example:

```jsx
import { Outlet } from "react-router-dom";

function Dashboard() {
    return (
        <div>
            <h2>Dashboard</h2>
            <Outlet />
        </div>
    );
}
```

## 11. Outlet

- Outlet is a component from React Router.
- It renders the matching child route inside the parent route.

Example:

```jsx
<Route path="/dashboard" element={<Dashboard />}>
    <Route path="profile" element={<Profile />} />
    <Route path="settings" element={<Settings />} />
</Route>
```

## 12. Important React Router Concepts

| Concept | Purpose |
|---|---|
| BrowserRouter | Enables browser-based routing |
| Routes | Groups route definitions |
| Route | Defines a URL and its component |
| Link | Navigates between pages |
| NavLink | Navigation with active-state support |
| useNavigate | Navigates programmatically |
| useParams | Reads dynamic URL parameters |
| Outlet | Displays nested routes |

## 13. Important Notes

- React Router uses client-side navigation.
- Use Link instead of ordinary anchor tags for internal navigation.
- Use NavLink when active navigation styling is required.
- useNavigate is useful for navigation after an action.
- useParams returns URL parameters as strings.
- Nested routes require Outlet to display their child content.
- BrowserRouter should normally wrap the application only once.
- A production server should be configured to serve the application entry point for client-side routes.

## 14. Related Files

- Installing-React-Router.md
- BrowserRouter.jsx
- Routes-and-Route.jsx
- Link-and-NavLink.jsx
- useNavigate.jsx
- useParams.jsx
- Nested-Routes.jsx
- React-Router-Examples.jsx
