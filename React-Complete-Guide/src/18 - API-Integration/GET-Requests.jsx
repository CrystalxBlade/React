
import { useState } from "react";

function GetRequests() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function getSinglePost() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts/1"
      );

      if (!response.ok) {
        throw new Error("Unable to get post");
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
      <h2>GET Request</h2>

      <button onClick={getSinglePost}>
        Get Post
      </button>

      {loading && <p>Fetching post...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {post && (
        <div>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
          <p>Post ID: {post.id}</p>
          <p>User ID: {post.userId}</p>
        </div>
      )}
    </div>
  );
}

export default GetRequests;
