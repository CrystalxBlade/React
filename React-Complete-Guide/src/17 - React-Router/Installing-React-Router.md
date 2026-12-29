
# Installing React Router

## 1. What is React Router?

React Router is a routing library that allows React applications to navigate between different pages without performing a full browser reload.

## 2. Installation

Open your existing React project terminal.

Run:

```bash
npm install react-router-dom
```

## 3. Verify Installation

Open your `package.json` file.

You should find React Router inside dependencies.

Example:

```json
{
    "dependencies": {
        "react": "^19.0.0",
        "react-dom": "^19.0.0",
        "react-router-dom": "^7.0.0"
    }
}
```

Note: Version numbers are examples. Your installed versions may differ.

## 4. Important Imports

```jsx
import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    NavLink,
    Outlet,
    useNavigate,
    useParams
} from "react-router-dom";
```

## 5. Basic Project Structure

```text
src/
│
├── App.jsx
├── main.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   └── Contact.jsx
│
└── components/
    └── Navbar.jsx
```

## 6. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 7. Important Notes

- Install React Router only once in your project.
- Do not create a new Vite project for routing.
- BrowserRouter should wrap the application once.
- React Router handles navigation inside the application.
- Keep your page components organized in separate files.
