import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">

      <div className="header">
        <h1>Home Page</h1>
        <p>Welcome to Event Management System</p>
      </div>

      <div className="nav-buttons">
        <button onClick={() => navigate("/events")}>
          View Events
        </button>

        <button onClick={() => navigate("/profile")}>
          Profile
        </button>

        <button onClick={() => navigate("/bookedEvents")}>
          BookedEvents
        </button>

        <button onClick={() => navigate("/create-event")}>
          Create Event
        </button>
      </div>

    </div>
  );
}

export default Home;