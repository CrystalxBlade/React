# 02 - Environment Setup

## What is Environment Setup?

Environment setup means installing and configuring the tools required to develop and run React applications.

### Tools Required for React Development

| Tool | Purpose |
|---|---|
| Node.js | Runs JavaScript outside the browser and supports development tools |
| npm | Installs and manages JavaScript packages |
| VS Code | Code editor used to write code |
| Vite | Creates and runs React development projects |
| Google Chrome | Browser used to view and test applications |

---

## What is Node.js?

Node.js is a JavaScript runtime environment that allows JavaScript code to execute outside the browser.

Normally, JavaScript runs inside browsers like Chrome.

Node.js allows JavaScript to run directly on your computer.

### Why do we need Node.js for React?

We use Node.js because React development tools require it.

For example:
- Running Vite.
- Installing React packages.
- Running development servers.
- Building React applications.

---

## What is npm?

npm stands for Node Package Manager.

It is used to install, manage and update JavaScript packages.

Examples:

```bash
npm install
npm install react-router-dom
npm uninstall react-router-dom
```

### What is a package?

A package is reusable code created by developers that can be installed and used in a project.

For example, React itself is a package.

---

## What is Vite?

Vite is a frontend development tool used to create and run modern web applications.

It provides:
- Fast development server.
- Hot Module Replacement (HMR).
- Development and production builds.
- Support for React and other frontend frameworks.

### What is HMR?

HMR stands for Hot Module Replacement.

It updates changed modules in the browser during development without requiring a complete page reload in many cases.

---

## What is React?

React is a JavaScript library used to build user interfaces.

Vite helps us create and run a React project, while React is used to build the UI.

**Remember:**

- Node.js = JavaScript runtime.
- npm = Package manager.
- Vite = Development tool and build tool.
- React = UI library.
- VS Code = Code editor.
- Chrome = Browser.

---

## Basic Commands

| Command | Purpose |
|---|---|
| `node -v` | Check Node.js version |
| `npm -v` | Check npm version |
| `npm create vite@latest` | Create a Vite project |
| `npm install` | Install project dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build |

