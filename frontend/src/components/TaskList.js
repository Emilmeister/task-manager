import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import TaskService from "../services/task.service";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = () => {
    TaskService.getAll()
      .then((response) => {
        setTasks(response.data);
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

  const getStatusClass = (status) => {
    switch (status) {
      case "to_do":
        return "status-to_do";
      case "in_progress":
        return "status-in_progress";
      case "done":
        return "status-done";
      default:
        return "";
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
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2>Tasks</h2>
            <Link to="/tasks/new" className="btn btn-primary">
              Create Task
            </Link>
          </div>

          {message && (
            <div className="alert alert-danger" role="alert">
              {message}
            </div>
          )}

          {loading ? (
            <div>Loading...</div>
          ) : (
            <div>
              {tasks.length === 0 ? (
                <p>No tasks found.</p>
              ) : (
                <div>
                  {tasks.map((task) => (
                    <div key={task.id} className="task-card">
                      <div className="task-title">
                        <Link to={`/tasks/${task.id}`}>{task.title}</Link>
                      </div>
                      <p>{task.description}</p>
                      <div className="d-flex justify-content-between align-items-center">
                        <span className={`task-status ${getStatusClass(task.status)}`}>
                          {getStatusText(task.status)}
                        </span>
                        <small>Created: {new Date(task.created_at).toLocaleDateString()}</small>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskList;