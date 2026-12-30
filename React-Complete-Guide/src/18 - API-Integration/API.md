
# API Integration in React

## 1. What is an API?

API stands for Application Programming Interface.

An API allows two applications to communicate with each other.

For example:

- React frontend requests user information.
- Backend receives the request.
- Backend processes the request.
- Backend sends data back to React.
- React displays that data on the screen.

### Simple API Flow

React App -> API Request -> Server -> API Response -> React App

## 2. What is API Integration?

API Integration means connecting your React application to an external API or backend.

Examples:

- Fetching users from a database.
- Displaying products from an online store.
- Sending login information.
- Creating a new post.
- Updating a user's profile.
- Deleting a record.

## 3. What is JSON?

JSON stands for JavaScript Object Notation.

It is a common format used to exchange data between applications.

Example:

{
  "id": 1,
  "name": "Blade",
  "email": "blade@example.com"
}

JSON data looks similar to a JavaScript object, but it is transferred as text.

## 4. What is Fetch API?

Fetch API is a built-in JavaScript feature used to make HTTP requests.

Example:

fetch("https://jsonplaceholder.typicode.com/posts")
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.log(error));

Fetch returns a Promise.

## 5. What is Axios?

Axios is an external JavaScript library used to make HTTP requests.

Install it:

npm install axios

Example:

import axios from "axios";

axios.get("https://jsonplaceholder.typicode.com/posts")
  .then(response => {
    console.log(response.data);
  })
  .catch(error => {
    console.log(error);
  });

Axios automatically parses JSON responses.

## 6. HTTP Methods

HTTP methods describe what action we want to perform.

| Method | Purpose |
|--------|---------|
| GET | Retrieve data |
| POST | Create new data |
| PUT | Replace existing data |
| PATCH | Partially update data |
| DELETE | Delete data |

## 7. GET Request

GET is used to retrieve data from an API.

Example:

fetch("https://jsonplaceholder.typicode.com/posts")
  .then(response => response.json())
  .then(data => console.log(data));

## 8. POST Request

POST is used to send data to a server and create a new resource.

Example:

fetch("https://jsonplaceholder.typicode.com/posts", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    title: "My First Post",
    body: "Learning React API Integration",
    userId: 1
  })
});

JSON.stringify() converts a JavaScript object into JSON text.

## 9. PUT Request

PUT is generally used to replace an existing resource.

Example:

fetch("https://jsonplaceholder.typicode.com/posts/1", {
  method: "PUT",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    id: 1,
    title: "Updated Title",
    body: "Updated Content",
    userId: 1
  })
});

## 10. DELETE Request

DELETE is used to request the removal of a resource.

Example:

fetch("https://jsonplaceholder.typicode.com/posts/1", {
  method: "DELETE"
});

## 11. Loading States

When an API request is running, the application may need to show a loading message.

Example:

const [loading, setLoading] = useState(true);

if (loading) {
  return <p>Loading...</p>;
}

Loading states improve user experience.

## 12. Error Handling

API requests can fail for different reasons:

- Internet connection problems.
- Server errors.
- Invalid URLs.
- Unauthorized requests.
- Invalid data.

Use try...catch with async/await.

Example:

try {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Request failed");
  }

  const data = await response.json();
} catch (error) {
  console.log(error.message);
}

Important:
Fetch does not automatically throw an error for HTTP error responses such as 404 or 500. Check response.ok.

## 13. Async and Await

async and await make Promise-based code easier to read.

Example:

async function getPosts() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }

    const data = await response.json();

    console.log(data);
  } catch (error) {
    console.log(error.message);
  }
}

## 14. useEffect and API Requests

useEffect is commonly used to fetch data when a component loads.

Example:

useEffect(() => {
  async function fetchUsers() {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    const data = await response.json();

    setUsers(data);
  }

  fetchUsers();
}, []);

The empty dependency array means the effect runs after the initial render.

## 15. Important Concepts

- API: A way for applications to communicate.
- Endpoint: A URL where an API resource can be accessed.
- Request: A message sent to an API.
- Response: Data returned by an API.
- JSON: A common data exchange format.
- Promise: Represents an operation that may finish later.
- async: Declares an asynchronous function.
- await: Waits for a Promise to settle inside an async function.
- CRUD: Create, Read, Update, Delete.

## 16. Practice API

We will use JSONPlaceholder:

https://jsonplaceholder.typicode.com/

Useful endpoints:

GET all posts:
https://jsonplaceholder.typicode.com/posts

GET one post:
https://jsonplaceholder.typicode.com/posts/1

GET users:
https://jsonplaceholder.typicode.com/users

POST a post:
https://jsonplaceholder.typicode.com/posts

Remember:
JSONPlaceholder is a fake REST API. It simulates creating, updating, and deleting data, but those changes are not permanently saved.

## 17. What You Should Practise

1. Fetch all posts.
2. Display posts using map().
3. Fetch a single post.
4. Create a new post using POST.
5. Update a post using PUT.
6. Delete a post.
7. Display a loading message.
8. Display an error message.
9. Try the same request using Fetch and Axios.
10. Combine API requests with useEffect and useState.
