# 12. useEffect Hook

## Introduction

The `useEffect` Hook allows React components to synchronize with external systems such as APIs, timers, browser events, and subscriptions.

It runs after React commits changes to the screen.

## Why Do We Need useEffect?

We use `useEffect` when a component needs to interact with something outside React's rendering process.

Examples:

- Fetching data from APIs.
- Updating the document title.
- Setting up timers.
- Adding event listeners.
- Managing subscriptions.
- Synchronizing with external systems.

## Syntax

```jsx
import { useEffect } from "react";

useEffect(() => {
    // Side effect logic
}, [dependencies]);
```

## Three Common Effect Patterns

| Pattern | Behavior |
|---|---|
| No dependency array | Runs after every committed render. |
| Empty dependency array `[]` | Runs after the initial mount. |
| Dependency array `[value]` | Runs after the initial mount and when the dependency changes. |

## Cleanup Function

The cleanup function runs before an Effect is set up again and when the component is removed from the screen.

It is commonly used to:

- Clear timers.
- Remove event listeners.
- Cancel or ignore outdated requests.
- Unsubscribe from external systems.

## Important Points

- `useEffect` is used for synchronizing with external systems.
- Effects run after React commits a render.
- Dependencies control when an Effect is re-synchronized.
- Cleanup functions prevent unwanted ongoing processes.
- Effects should not be used for calculations that can be performed during rendering.

## Conclusion

The `useEffect` Hook helps React components interact with external systems and manage side effects throughout their lifecycle.