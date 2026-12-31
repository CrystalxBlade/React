
import { useState } from "react";

function LoadingStates() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchUsers() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error("Unable to load users");
      }

      const data = await response.json();

      setUsers(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2>Loading States</h2>

      <button onClick={fetchUsers} disabled={loading}>
        {loading ? "Please Wait..." : "Load Users"}
      </button>

      {loading && <p>Loading users from server...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && users.length === 0 && !error && (
        <p>Click the button to load users.</p>
      )}

      {!loading && users.length > 0 && (
        <ul>
          {users.map(user => (
            <li key={user.id}>
              {user.name} - {user.email}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default LoadingStates;
