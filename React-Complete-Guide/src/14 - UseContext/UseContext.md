
# React useContext Hook

## 1. What is Context API?

- Context API is a React feature used to share data between components.
- It allows components to access shared data without passing props manually through every component.
- It helps solve a problem called Prop Drilling.

## 2. What is Prop Drilling?

Prop Drilling happens when data is passed through multiple components just to reach a deeply nested component.

Example:

App → Parent → Child → Grandchild

Instead of passing props through every component, Context allows the Grandchild to access the shared data directly.

## 3. What is useContext?

- `useContext` is a React Hook used to read values from a Context.
- It allows components to access shared data without receiving it through props.
- It subscribes the component to changes in that Context.

## 4. Creating Context

Import `createContext` from React.

```jsx
import { createContext } from "react";

const UserContext = createContext();
```

`createContext()` creates a Context object.

## 5. Context Provider

A Provider makes a Context value available to components inside it.

```jsx
<UserContext.Provider value="Blade">
    <Profile />
</UserContext.Provider>
```

- `value` contains the shared data.
- Components inside the Provider can access that data.
- Components outside the Provider cannot access that Provider's value.

## 6. Using useContext

Import `useContext` and the Context object.

```jsx
import { useContext } from "react";

const user = useContext(UserContext);
```

The component receives the nearest matching Provider's value.

## 7. Complete Example

```jsx
import { createContext, useContext } from "react";

const UserContext = createContext();

function Profile() {
    const user = useContext(UserContext);

    return <h2>Hello, {user}!</h2>;
}

function App() {
    return (
        <UserContext.Provider value="Blade">
            <Profile />
        </UserContext.Provider>
    );
}

export default App;
```

## 8. Common Use Cases

1. User authentication information.
2. Theme switching (Dark Mode / Light Mode).
3. Language preferences.
4. Shopping cart data.
5. Application-wide settings.

## 9. Important Notes

- `createContext()` creates a Context object.
- A Provider supplies the Context value.
- `useContext()` reads the Context value.
- Context helps avoid unnecessary prop drilling.
- When the Provider value changes, components using that Context can re-render.
- Context does not automatically replace state management.
- Context should be used when data needs to be shared across multiple components.

## 10. Context API vs Props

| Props | Context API |
|---|---|
| Passes data between components | Shares data across a component tree |
| Data is passed manually | Data can be accessed directly |
| Can cause prop drilling | Helps avoid prop drilling |
| Useful for direct communication | Useful for shared data |

## 11. Related Files

- `Context-Basics.jsx`
- `Creating-Context.jsx`
- `Context-Provider.jsx`
- `useContext-Hook.jsx`
- `UseContext-Examples.jsx`
