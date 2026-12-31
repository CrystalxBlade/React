
import { useState } from "react";

function PutRequests() {
  const [title, setTitle] = useState("Updated by React");
  const [body, setBody] = useState("This post has been updated.");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function updatePost() {
    try {
      setLoading(true);
      setError("");
      setResult(null);

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts/1",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            id: 1,
            title: title,
            body: body,
            userId: 1
          })
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update post");
      }

      const data = await response.json();

      setResult(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2>PUT Request</h2>

      <label>New Title:</label>
      <br />

      <input
        value={title}
        onChange={event => setTitle(event.target.value)}
      />

      <br />
      <br />

      <label>New Content:</label>
      <br />

      <textarea
        value={body}
        onChange={event => setBody(event.target.value)}
      />

      <br />
      <br />

      <button onClick={updatePost} disabled={loading}>
        {loading ? "Updating..." : "Update Post"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {result && (
        <div>
          <h3>Updated Post Response</h3>
          <p>ID: {result.id}</p>
          <p>Title: {result.title}</p>
          <p>Content: {result.body}</p>
        </div>
      )}
    </div>
  );
}

export default PutRequests;
