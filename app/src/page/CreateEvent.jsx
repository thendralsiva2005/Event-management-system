import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateEvent() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newEvent = {
      id: Date.now(),
      title,
      date,
      location,
    };

    const events = JSON.parse(localStorage.getItem("events")) || [];
    events.push(newEvent);
    localStorage.setItem("events", JSON.stringify(events));

    alert("Event Created Successfully");

    navigate("/events");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Create Event</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Event Title</label><br/>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <br/>

        <div>
          <label>Date</label><br/>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <br/>

        <div>
          <label>Location</label><br/>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />
        </div>

        <br/>

        <button type="submit">Create Event</button>
      </form>
    </div>
  );
}

export default CreateEvent;