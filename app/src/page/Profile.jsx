import React from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const user = {
    name: "BEN 10",
    email: "bentennyson@example.com",
    role: "User"
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Profile</h1>

      <div style={{
        border: "1px solid #ccc",
        padding: "20px",
        borderRadius: "6px",
        width: "300px"
      }}>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>

        {/* <button onClick={() => navigate("/home")}>
          Back to Home
        </button> */}
      </div>
    </div>
  );
}

export default Profile;