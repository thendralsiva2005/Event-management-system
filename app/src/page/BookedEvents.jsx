import React from "react";
import { useNavigate } from "react-router-dom";

function BookedEvents() {
  const navigate = useNavigate();

  const bookedEvents = [
    { id: 1, title: "One-Day Hackathon", date: "10 July 2026", location: "Chennai" },

  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Booked Events</h1>

      {bookedEvents.length === 0 ? (
        <p>No events booked yet.</p>
      ) : (
        bookedEvents.map((event) => (
          <div key={event.id} style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "6px"
          }}>
            <h3>{event.title}</h3>
            <p>Date: {event.date}</p>
            <p>Location: {event.location}</p>

            <button>Cancel Booking</button>
          </div>
        ))
      )}

      <br />

      <button onClick={() => navigate("/events")}>
        Browse Events
      </button>
    </div>
  );
}

export default BookedEvents;