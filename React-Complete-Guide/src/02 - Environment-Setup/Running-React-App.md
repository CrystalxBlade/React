# Running a React App

## Step 1: Open Your React Project

Open the `React-Complete-Guide` folder in VS Code.

## Step 2: Open the Terminal

Go to:

`Terminal → New Terminal`

Make sure the terminal is inside your project folder.

You should see something similar to:

```text
PS D:\VS Codes\React-Complete-Guide>
```

## Step 3: Install Dependencies

If this is the first time running the project, execute:

```bash
npm install
```

You generally don't need to repeat this every time.

## Step 4: Start the Development Server

Run:

```bash
npm run dev
```

Vite will show something similar to:

```text
VITE ready

Local:   http://localhost:5173/
Network: use --host to expose
```

## Step 5: Open the Application

Copy:

```text
http://localhost:5173/
```

Open Google Chrome and paste the address.

Your React application should appear.

## Step 6: Make Changes

Open `src/App.jsx`.

Change the code:

```jsx
function App() {
  return (
    <div>
      <h1>Hello React!</h1>
      <p>My first React application.</p>
    </div>
  );
}

export default App;
```

Save the file.

Vite will update the browser automatically using Hot Module Replacement (HMR).

## Step 7: Stop the Development Server

Go to the terminal and press:

```text
Ctrl + C
```

This stops the development server.

## Important Commands

### Start Development Server

```bash
npm run dev
```

### Create Production Build

```bash
npm run build
```

This creates an optimised production version of your application inside the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

This starts a local server to preview the production build.

## Important Notes

- `npm run dev` is used during development.
- `npm run build` creates the production build.
- `npm run preview` previews the production build.
- Keep the terminal running while you work in the development server.
- Press `Ctrl + C` to stop the server.

