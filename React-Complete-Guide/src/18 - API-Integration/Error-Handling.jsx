
import { useState } from "react";

function ErrorHandling() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchInvalidPost() {
    try {
      setLoading(true);
      setError("");
      setPost(null);

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts/999999"
      );

      if (!response.ok) {
        throw new Error(
          `HTTP Error: ${response.status}`
        );
      }

      const data = await response.json();

      setPost(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2>API Error Handling</h2>

      <button onClick={fetchInvalidPost} disabled={loading}>
        {loading ? "Checking..." : "Fetch Invalid Post"}
      </button>

      {loading && <p>Loading...</p>}

      {error && (
        <p style={{ color: "red" }}>
          Error: {error}
        </p>
      )}

      {post && (
        <div>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      )}
    </div>
  );
}

export default ErrorHandling;
