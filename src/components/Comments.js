import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Mock API URL
const API_URL = "https://jsonplaceholder.typicode.com/comments";

function Comments() {

  // State to store comments
  const [comments, setComments] = useState([]);

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [body, setBody] = useState("");

  // Edit state
  const [editId, setEditId] = useState(null);

  // Fetch comments on load
  useEffect(() => {
    axios.get(API_URL)
      .then(res => {
        setComments(res.data.slice(0, 5));
      })
      .catch(err => console.error(err));
  }, []);

  // ADD COMMENT
  const addComments = () => {
    if (!name || !email || !body) {
      alert("Fields should not be empty!");
      return;
    }

    axios.post(API_URL, {
      name,
      email,
      body,
      postId: 1
    })
    .then(res => {
      setComments([...comments, res.data]);
      setName("");
      setEmail("");
      setBody("");
      alert("Comment added successfully!");
    });
  };

  // START EDIT
  const startEdit = (comment) => {
    setEditId(comment.id);
    setName(comment.name);
    setEmail(comment.email);
    setBody(comment.body);
  };

  // UPDATE COMMENT
  const updateComment = () => {
    if (!name || !email || !body) {
      alert("Fields should not be empty!");
      return;
    }

    axios.patch(`${API_URL}/${editId}`, {
      name,
      email,
      body
    })
    .then(() => {
      setComments(
        comments.map(c =>
          c.id === editId ? { ...c, name, email, body } : c
        )
      );

      setEditId(null);
      setName("");
      setEmail("");
      setBody("");

      alert("Comment updated successfully!");
    });
  };

  // DELETE COMMENT
  const deleteComment = (id) => {
    axios.delete(`${API_URL}/${id}`)
      .then(() => {
        setComments(comments.filter(c => c.id !== id));
        alert("Comment deleted successfully!");
      });
  };

  // CANCEL EDIT
  const cancelEdit = () => {
    setEditId(null);
    setName("");
    setEmail("");
    setBody("");
  };

  return (
    <div>
      <h3>Comments List</h3>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>EMAIL</th>
            <th>BODY</th>
            <th>ACTION</th>
          </tr>
        </thead>

        <tbody>
          {comments.map(comment => (
            <tr key={comment.id}>
              <td>{comment.id}</td>
              <td>{comment.name}</td>
              <td>{comment.email}</td>
              <td>{comment.body}</td>
              <td>
                <button
                  className="btn btn-info"
                  onClick={() => startEdit(comment)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger"
                  onClick={() => deleteComment(comment.id)}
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
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </td>

            <td>
              <input
                className="form-control"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                    onClick={updateComment}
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
                  onClick={addComments}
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

export default Comments;