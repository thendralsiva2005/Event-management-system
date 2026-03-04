import React from "react";

function Event() {
  const events = [
    { id: 1, title: "One-Day Hackathon", date: "10 July 2026", location: "Chennai" },

  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Events</h1>

      {events.map((event) => (
        <div key={event.id} style={{
          border: "1px solid #ccc",
          padding: "15px",
          marginBottom: "10px",
          borderRadius: "6px"
        }}>
          <h3>{event.title}</h3>
          <p>Date: {event.date}</p>
          <p>Location: {event.location}</p>
          <button>Book Event</button>
          {/* <button onClick={() => navigate("/home")}>
          Back to Home
        </button> */}
        </div>
      ))}
    </div>
  );
}

export default Event;