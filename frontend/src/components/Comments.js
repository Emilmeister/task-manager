import React, { useState, useEffect } from "react";
import CommentService from "../services/comment.service";

const Comments = ({ taskId }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadComments();
  }, [taskId]);

  const loadComments = () => {
    CommentService.getByTaskId(taskId)
      .then((response) => {
        setComments(response.data);
        setLoading(false);
      })
      .catch((error) => {
        const resMessage =
          (error.response &&
            error.response.data &&
            error.response.data.detail) ||
          error.message ||
          error.toString();

        setMessage(resMessage);
        setLoading(false);
      });
  };

  const handleAddComment = (e) => {
    e.preventDefault();

    if (!newComment.trim()) {
      return;
    }

    const commentData = {
      content: newComment,
      task_id: taskId
    };

    CommentService.create(commentData)
      .then((response) => {
        setComments([...comments, response.data]);
        setNewComment("");
      })
      .catch((error) => {
        const resMessage =
          (error.response &&
            error.response.data &&
            error.response.data.detail) ||
          error.message ||
          error.toString();

        setMessage(resMessage);
      });
  };

  return (
    <div className="comments-section">
      <h3>Comments</h3>

      {message && (
        <div className="alert alert-danger" role="alert">
          {message}
        </div>
      )}

      {loading ? (
        <div>Loading comments...</div>
      ) : (
        <div>
          {comments.length === 0 ? (
            <p>No comments yet.</p>
          ) : (
            <div>
              {comments.map((comment) => (
                <div key={comment.id} className="comment-card">
                  <p>{comment.content}</p>
                  <div className="d-flex justify-content-between">
                    <small>By: {comment.author_id}</small>
                    <small>{new Date(comment.created_at).toLocaleString()}</small>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="mt-3">
        <form onSubmit={handleAddComment}>
          <div className="form-group">
            <textarea
              className="form-control"
              rows="3"
              placeholder="Add a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary">
            Add Comment
          </button>
        </form>
      </div>
    </div>
  );
};

export default Comments;