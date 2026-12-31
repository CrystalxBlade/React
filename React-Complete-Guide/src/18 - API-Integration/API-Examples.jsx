
import { useEffect, useState } from "react";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

function APIExamples() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // GET: Fetch posts
  async function fetchPosts() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}?_limit=5`);

      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }

      const data = await response.json();

      setPosts(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  // Load posts when component mounts
  useEffect(() => {
    fetchPosts();
  }, []);

  // POST: Create a new post
  async function createPost(event) {
    event.preventDefault();

    try {
      setError("");
      setMessage("");

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: title,
          body: body,
          userId: 1
        })
      });

      if (!response.ok) {
        throw new Error("Failed to create post");
      }

      const newPost = await response.json();

      setPosts(previousPosts => [
        newPost,
        ...previousPosts
      ]);

      setTitle("");
      setBody("");

      setMessage("Post created successfully!");
    } catch (error) {
      setError(error.message);
    }
  }

  // PUT: Update a post
  async function updatePost(post) {
    try {
      setError("");
      setMessage("");

      const response = await fetch(`${API_URL}/${post.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          id: post.id,
          title: `${post.title} (Updated)`,
          body: post.body,
          userId: post.userId
        })
      });

      if (!response.ok) {
        throw new Error("Failed to update post");
      }

      const updatedPost = await response.json();

      setPosts(previousPosts =>
        previousPosts.map(item =>
          item.id === post.id ? updatedPost : item
        )
      );

      setMessage("Post updated successfully!");
    } catch (error) {
      setError(error.message);
    }
  }

  // DELETE: Delete a post
  async function deletePost(id) {
    try {
      setError("");
      setMessage("");

      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Failed to delete post");
      }

      setPosts(previousPosts =>
        previousPosts.filter(post => post.id !== id)
      );

      setMessage("Post deleted successfully!");
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div>
      <h2>React API Integration</h2>

      <button onClick={fetchPosts} disabled={loading}>
        {loading ? "Loading..." : "Refresh Posts"}
      </button>

      <hr />

      <h3>Create New Post</h3>

      <form onSubmit={createPost}>
        <input
          type="text"
          placeholder="Enter post title"
          value={title}
          onChange={event => setTitle(event.target.value)}
          required
        />

        <br />
        <br />

        <textarea
          placeholder="Enter post content"
          value={body}
          onChange={event => setBody(event.target.value)}
          required
        />

        <br />
        <br />

        <button type="submit">
          Create Post
        </button>
      </form>

      <hr />

      {error && (
        <p style={{ color: "red" }}>
          Error: {error}
        </p>
      )}

      {message && (
        <p style={{ color: "green" }}>
          {message}
        </p>
      )}

      <h3>Posts</h3>

      {loading && <p>Fetching posts...</p>}

      {!loading && posts.length === 0 && (
        <p>No posts available.</p>
      )}

      {posts.map(post => (
        <div
          key={post.id}
          style={{
            border: "1px solid gray",
            padding: "15px",
            marginBottom: "15px"
          }}
        >
          <h4>{post.title}</h4>

          <p>{post.body}</p>

          <button onClick={() => updatePost(post)}>
            Update
          </button>

          {" "}

          <button onClick={() => deletePost(post.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default APIExamples;
