# React Project Structure

When we create a React project using Vite, it generates several files and folders.

## Default Vite Project Structure

```text
React-Complete-Guide/
│
├── node_modules/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Explanation of Files and Folders

### 1. node_modules/

This folder contains the packages and dependencies installed in the project.

Example:
- React
- React DOM
- Vite
- Other installed packages

**Important:** Don't manually edit files inside `node_modules`.

### 2. public/

This folder stores static assets that can be served directly.

Examples:
- Images
- Icons
- Favicon
- Other static files

### 3. src/

`src` stands for source.

This is where we write most of our React application code.

It contains:

**App.jsx**

The main application component.

**App.css**

CSS styles for the App component.

**index.css**

Global CSS styles.

**main.jsx**

The entry point of the React application. It renders the App component into the HTML page.

**assets/**

Stores assets imported into the application, such as images and SVG files.

### 4. index.html

The main HTML file loaded by the browser.

It contains the root HTML element where React renders the application.

### 5. package.json

Contains project information, dependencies and scripts.

Example:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

### 6. package-lock.json

Records the exact dependency versions used by npm to help maintain consistent installations.

### 7. .gitignore

Specifies files and folders Git should ignore.

For example:

```text
node_modules
dist
.env
```

### 8. vite.config.js

Contains configuration settings for Vite.

### 9. eslint.config.js

Contains ESLint configuration used to identify potential problems in JavaScript code.

---

## How React Application Starts

The basic flow is:

```text
index.html
    ↓
main.jsx
    ↓
App.jsx
    ↓
Other Components
    ↓
User Interface
```

### Understanding main.jsx

Example:

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

Explanation:

- `StrictMode` helps identify potential problems during development.
- `createRoot()` creates a React root.
- `document.getElementById('root')` finds the root element in `index.html`.
- `render()` displays the App component.

### Understanding index.html

The important part is:

```html
<div id="root"></div>
```

React uses this element as the location where the application UI is displayed.

---

## Our Learning Project Structure

We will keep all React learning topics inside `src`.

```text
React-Complete-Guide/
│
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   │
│   ├── 01-Introduction/
│   │
│   ├── 02-Environment-Setup/
│   │
│   ├── 03-JSX/
│   │
│   ├── 04-Components/
│   │
│   └── ...
│
└── package.json
```

**Remember:** The default Vite structure may contain additional files depending on the template and Vite version.

