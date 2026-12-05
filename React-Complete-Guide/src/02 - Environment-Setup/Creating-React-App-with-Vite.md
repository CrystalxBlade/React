# Creating a React App with Vite

## What is Vite?

Vite is a frontend development tool that helps us create, run and build modern web applications.

We will use Vite to create our React project.

## Step 1: Open VS Code

Open VS Code and open the folder where you want to keep your React project.

Example:

`D:\VS Codes\`

## Step 2: Open the Terminal

Go to:

`Terminal → New Terminal`

## Step 3: Create a Vite Project

Run:

```bash
npm create vite@latest
```

Vite will ask you some questions.

### Question 1: Project Name

Enter:

```text
React-Complete-Guide
```

### Question 2: Select a Framework

Choose:

```text
React
```

### Question 3: Select a Variant

Choose:

```text
JavaScript
```

**Important:** Select JavaScript, not TypeScript.

## Step 4: Open Your Project Folder

Run:

```bash
cd React-Complete-Guide
```

## Step 5: Install Dependencies

Run:

```bash
npm install
```

This installs the packages required by your project.

## Step 6: Start the Development Server

Run:

```bash
npm run dev
```

Vite will display a local address.

Example:

```text
Local: http://localhost:5173/
```

Open this address in Google Chrome to see your React application.

## Complete Command Sequence

```bash
npm create vite@latest

cd React-Complete-Guide

npm install

npm run dev
```

## Important Notes

- Create the main Vite project only once.
- Keep your learning folders inside the same project's `src` folder.
- Do not create a separate Vite project for every React topic.
- Use `.jsx` for your React components.
- Use `.js` for ordinary JavaScript files.
- Use `.css` for styling.

