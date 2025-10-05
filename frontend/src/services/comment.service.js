import axios from "axios";
import authHeader from "./auth-header";

const API_URL = "http://localhost:8000/comments/";

class CommentService {
  getByTaskId(taskId) {
    return axios.get(API_URL + `task/${taskId}`, { headers: authHeader() });
  }

  create(data) {
    return axios.post(API_URL, data, { headers: authHeader() });
  }

  update(id, data) {
    return axios.put(API_URL + id, data, { headers: authHeader() });
  }

  delete(id) {
    return axios.delete(API_URL + id, { headers: authHeader() });
  }
}

export default new CommentService();