import React, { useState, useEffect } from "react";
import AuthService from "../services/auth.service";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = AuthService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
  }, []);

  return (
    <div className="container">
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h2>User Profile</h2>
            </div>
            <div className="card-body">
              {user ? (
                <div>
                  <div className="form-group">
                    <label>Username:</label>
                    <p>{user.username}</p>
                  </div>
                  <div className="form-group">
                    <label>Email:</label>
                    <p>{user.email}</p>
                  </div>
                  <div className="form-group">
                    <label>Access Token:</label>
                    <p>{user.access_token}</p>
                  </div>
                </div>
              ) : (
                <p>Please login to view your profile.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;