import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Mock API URL
const API_URL = "https://jsonplaceholder.typicode.com/posts";

function Posts() {

  // State to store posts
  const [posts, setPosts] = useState([]);

  // Form states
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  // Edit state
  const [editId, setEditId] = useState(null);

  // Fetch posts on load
  useEffect(() => {
    axios.get(API_URL)
      .then(res => {
        setPosts(res.data.slice(0, 5));
      })
      .catch(err => console.error(err));
  }, []);

  // ADD POST
  const addPost = () => {
    if (!title || !body) {
      alert("Fields should not be empty!");
      return;
    }

    axios.post(API_URL, {
      title,
      body,
      userId: 1
    })
    .then(res => {
      setPosts([...posts, res.data]);
      setTitle("");
      setBody("");
      alert("Post added successfully!");
    });
  };

  // START EDIT
  const startEdit = (post) => {
    setEditId(post.id);
    setTitle(post.title);
    setBody(post.body);
  };

  // UPDATE POST
  const updatePost = () => {
    if (!title || !body) {
      alert("Fields should not be empty!");
      return;
    }

    axios.patch(`${API_URL}/${editId}`, {
      title,
      body,
      userId: 1
    })
    .then(() => {
      setPosts(
        posts.map(p =>
          p.id === editId ? { ...p, title, body } : p
        )
      );

      setEditId(null);
      setTitle("");
      setBody("");

      alert("Post updated successfully!");
    });
  };

  // DELETE POST
  const deletePost = (id) => {
    axios.delete(`${API_URL}/${id}`)
      .then(() => {
        setPosts(posts.filter(p => p.id !== id));
        alert("Post deleted successfully!");
      });
  };

  // CANCEL EDIT
  const cancelEdit = () => {
    setEditId(null);
    setTitle("");
    setBody("");
  };

  return (
    <div>
      <h3>Post List</h3>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>TITLE</th>
            <th>BODY</th>
            <th>ACTION</th>
          </tr>
        </thead>

        <tbody>
          {posts.map(post => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>{post.body}</td>
              <td>
                <button
                  className="btn btn-info"
                  onClick={() => startEdit(post)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger"
                  onClick={() => deletePost(post.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

        <tfoot>
          <tr>
            <td></td>
            <td>
              <input
                className="form-control"
                placeholder="Enter Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </td>
            <td>
              <input
                className="form-control"
                placeholder="Enter Body"
                value={body}
                onChange={(e) => setBody(e.target.value)}
              />
            </td>
            <td>
              {editId ? (
                <>
                  <button
                    className="btn btn-success me-2"
                    onClick={updatePost}
                  >
                    Update
                  </button>

                  <button
                    className="btn btn-warning"
                    onClick={cancelEdit}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  className="btn btn-primary"
                  onClick={addPost}
                >
                  Add
                </button>
              )}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default Posts;
