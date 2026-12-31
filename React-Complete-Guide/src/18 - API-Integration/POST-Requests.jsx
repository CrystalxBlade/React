
import { useState } from "react";

function PostRequests() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function createPost(event) {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            title: title,
            body: body,
            userId: 1
          })
        }
      );

      if (!response.ok) {
        throw new Error("Failed to create post");
      }

      const data = await response.json();

      setResult(data);
      setTitle("");
      setBody("");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2>POST Request</h2>

      <form onSubmit={createPost}>
        <div>
          <label>Post Title:</label>
          <br />

          <input
            type="text"
            value={title}
            onChange={event => setTitle(event.target.value)}
            placeholder="Enter title"
            required
          />
        </div>

        <br />

        <div>
          <label>Post Content:</label>
          <br />

          <textarea
            value={body}
            onChange={event => setBody(event.target.value)}
            placeholder="Enter post content"
            required
          />
        </div>

        <br />

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Post"}
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {result && (
        <div>
          <h3>Post Created Successfully!</h3>
          <p>ID: {result.id}</p>
          <p>Title: {result.title}</p>
          <p>Content: {result.body}</p>
        </div>
      )}
    </div>
  );
}

export default PostRequests;
