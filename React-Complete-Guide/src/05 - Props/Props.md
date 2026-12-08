# 05 - Props

## What are Props?

Props stands for **Properties**.

Props are used to pass data from a parent component to a child component.

They allow components to receive information and display different content.

### Why do we use Props?

Imagine creating a website with multiple user profile cards.

Each card needs different information:

- Name
- Age
- Job Title
- Location

Instead of creating a separate component for every user, we can create one reusable component and pass different data through props.

### Example

```jsx
function UserCard(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Age: {props.age}</p>
      <p>Job: {props.job}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <UserCard name="Crystal" age={24} job="Developer" />

      <UserCard name="Blade" age={25} job="Designer" />
    </div>
  );
}

export default App;
```

### Understanding the Example

- `App` is the parent component.
- `UserCard` is the child component.
- `name`, `age` and `job` are props.
- `props.name` accesses the name value.
- `props.age` accesses the age value.
- `props.job` accesses the job value.

The same component displays different information depending on the props it receives.

---

## 1. Passing Props

Passing props means sending data from a parent component to a child component.

### Step 1: Create a Child Component

```jsx
function Student(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Course: {props.course}</p>
    </div>
  );
}

export default Student;
```

### Step 2: Pass Props from the Parent

```jsx
import Student from "./Student";

function App() {
  return (
    <div>
      <Student name="Crystal" course="React" />
      <Student name="Blade" course=".NET" />
    </div>
  );
}

export default App;
```

### Passing Different Data Types

Props can contain different types of values.

**String:**

```jsx
<User name="Crystal" />
```

**Number:**

```jsx
<User age={24} />
```

**Boolean:**

```jsx
<User isActive={true} />
```

**Array:**

```jsx
<User skills={["C#", "SQL", "React"]} />
```

**Object:**

```jsx
<User user={{ name: "Crystal", age: 24 }} />
```

**Function:**

```jsx
<User greet={() => alert("Hello!")} />
```

### Props Destructuring

Instead of writing `props.name`, `props.age` and `props.job`, we can use destructuring.

```jsx
function UserCard({ name, age, job }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Job: {job}</p>
    </div>
  );
}

export default UserCard;
```

This makes the code shorter and easier to read.

---

## 2. Optional Props

Optional props are props that a component does not require.

A component can work even if an optional prop is not provided.

### Example

```jsx
function UserCard({ name, age, city }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>

      {city && <p>City: {city}</p>}
    </div>
  );
}

function App() {
  return (
    <div>
      <UserCard name="Crystal" age={24} city="Noida" />

      <UserCard name="Blade" age={25} />
    </div>
  );
}

export default App;
```

### Understanding the Example

The first `UserCard` receives:
- name
- age
- city

The second `UserCard` receives:
- name
- age

Since the second card doesn't receive `city`, the city paragraph is not displayed.

### Conditional Rendering with Optional Props

We can use:

**Logical AND (`&&`):**

```jsx
{city && <p>City: {city}</p>}
```

**Ternary Operator:**

```jsx
{city ? <p>City: {city}</p> : <p>City not provided</p>}
```

### Important

Props are optional unless you explicitly enforce a requirement through your own application logic or validation.

---

## 3. Default Props

Default props are fallback values used when a component does not receive a particular prop.

In modern functional components, JavaScript default parameters are the recommended approach.

### Example

```jsx
function UserCard({ name = "Guest", age = 18 }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <UserCard name="Crystal" age={24} />

      <UserCard />
    </div>
  );
}

export default App;
```

### Output

First component:

```text
Crystal
Age: 24
```

Second component:

```text
Guest
Age: 18
```

### Understanding Default Parameters

```jsx
function UserCard({ name = "Guest" }) {
  return <h2>{name}</h2>;
}
```

Here:
- If `name` is provided, React uses the provided value.
- If `name` is `undefined` or omitted, React uses `"Guest"`.

### Important Difference

Default values are used when a prop is missing or explicitly `undefined`.

If you pass `null`, the default value is not used.

Example:

```jsx
<UserCard name={null} />
```

The value of `name` will be `null`, not `"Guest"`.

### Remember

For modern functional components, prefer JavaScript default parameters instead of the older `Component.defaultProps` approach.

---

## 4. Children Props

`children` is a special prop that represents the content placed between a component's opening and closing tags.

It allows us to pass JSX or other React content inside a component.

### Example

```jsx
function Card({ children }) {
  return (
    <div>
      {children}
    </div>
  );
}

function App() {
  return (
    <div>
      <Card>
        <h2>Hello Crystal!</h2>
        <p>Welcome to React.</p>
      </Card>
    </div>
  );
}

export default App;
```

### Understanding the Example

We created a `Card` component.

Inside `App`, we placed an `h2` and a `p` element between the `Card` tags.

React makes this content available through the `children` prop.

### Another Example

```jsx
function Button({ children }) {
  return (
    <button>
      {children}
    </button>
  );
}

function App() {
  return (
    <div>
      <Button>Login</Button>

      <Button>Register</Button>

      <Button>Submit</Button>
    </div>
  );
}

export default App;
```

The same `Button` component displays different text.

### Why use Children Props?

1. Makes components flexible.
2. Allows components to wrap other components or elements.
3. Reduces repeated code.
4. Makes reusable layouts easier to build.

---

## 5. Props vs State

Props and State are both used to work with data in React, but they serve different purposes.

### What are Props?

Props are data passed from a parent component to a child component.

Example:

```jsx
function User({ name }) {
  return <h2>Hello, {name}!</h2>;
}

function App() {
  return <User name="Crystal" />;
}

export default App;
```

Here, `name` is received through props.

### What is State?

State is data managed inside a component.

When state changes, React can re-render the component to display the updated information.

We use the `useState` Hook to manage state.

Example:

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default Counter;
```

Here:
- `count` stores the current state value.
- `setCount` updates the state.
- `useState(0)` sets the initial value to zero.

### Difference Between Props and State

| Props | State |
|---|---|
| Passed from parent to child | Managed by a component |
| Read-only for the receiving component | Updated using its setter or state dispatch |
| Used to pass information | Used to manage changing data |
| Parent controls the values it passes | The component manages its own state |
| Changes when the parent provides new props | Changes when the state update is processed |

### Can Props and State Work Together?

Yes!

A parent component can pass its state value to a child component through props.

Example:

```jsx
import { useState } from "react";

function Display({ count }) {
  return <h2>Count: {count}</h2>;
}

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Display count={count} />

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default App;
```

Here:
- `App` manages the state.
- `Display` receives the value through props.
- When the state changes, React updates the displayed value.

### Quick Revision

- Props stands for Properties.
- Props pass data from parent components to child components.
- Props can contain strings, numbers, booleans, arrays, objects and functions.
- Destructuring makes props easier to access.
- Optional props do not need to be provided.
- Default parameters provide fallback values.
- `children` allows content to be passed inside a component.
- Props are read-only for the receiving component.
- State is managed inside a component.
- `useState` is used to manage state.