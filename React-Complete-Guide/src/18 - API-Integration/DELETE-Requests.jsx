
import { useState } from "react";

function DeleteRequests() {
  const [deleted, setDeleted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function deletePost() {
    try {
      setLoading(true);
      setError("");
      setDeleted(false);

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts/1",
        {
          method: "DELETE"
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete post");
      }

      setDeleted(true);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2>DELETE Request</h2>

      <p>Post ID: 1</p>

      <button onClick={deletePost} disabled={loading}>
        {loading ? "Deleting..." : "Delete Post"}
      </button>

      {deleted && (
        <p style={{ color: "green" }}>
          Delete request completed successfully!
        </p>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default DeleteRequests;
