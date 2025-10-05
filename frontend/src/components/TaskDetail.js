import React, { useState, useEffect } from "react";
import { useParams, Link, useHistory } from "react-router-dom";
import TaskService from "../services/task.service";
import Comments from "./Comments";

const TaskDetail = () => {
  const { id } = useParams();
  const history = useHistory();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadTask();
  }, [id]);

  const loadTask = () => {
    TaskService.get(id)
      .then((response) => {
        setTask(response.data);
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

  const deleteTask = () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      TaskService.delete(id)
        .then(() => {
          history.push("/tasks");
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
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "to_do":
        return "To Do";
      case "in_progress":
        return "In Progress";
      case "done":
        return "Done";
      default:
        return status;
    }
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-12">
          {message && (
            <div className="alert alert-danger" role="alert">
              {message}
            </div>
          )}

          {loading ? (
            <div>Loading...</div>
          ) : task ? (
            <div>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>{task.title}</h2>
                <div>
                  <Link to={`/tasks/${id}/edit`} className="btn btn-primary mr-2">
                    Edit
                  </Link>
                  <button onClick={deleteTask} className="btn btn-danger">
                    Delete
                  </button>
                </div>
              </div>

              <div className="task-card">
                <p>{task.description}</p>
                <div className="d-flex justify-content-between align-items-center">
                  <span className={`task-status status-${task.status}`}>
                    {getStatusText(task.status)}
                  </span>
                  <div>
                    <small>Created: {new Date(task.created_at).toLocaleString()}</small>
                    <br />
                    <small>Updated: {new Date(task.updated_at).toLocaleString()}</small>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <Comments taskId={id} />
              </div>
            </div>
          ) : (
            <p>Task not found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;