import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createEvent } from "../api";

function CreateEvent() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [capacity, setCapacity] = useState("");
  const [deadline, setDeadline] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const userId = localStorage.getItem("userId");
    if (!userId) {
      setError("You must be logged in to create an event.");
      return;
    }
    setLoading(true);
    try {
      await createEvent({
        userId: Number(userId),
        title,
        description,
        location,
        eventDate: date,
        capacity: Number(capacity),
        registrationDeadline: deadline,
      });
      alert("Event Created Successfully!");
      navigate("/events");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Create Event</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Event Title</label><br />
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div><br />

        <div>
          <label>Description</label><br />
          <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} required />
        </div><br />

        <div>
          <label>Event Date</label><br />
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </div><br />

        <div>
          <label>Location</label><br />
          <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} required />
        </div><br />

        <div>
          <label>Capacity</label><br />
          <input type="number" min="1" value={capacity} onChange={(e) => setCapacity(e.target.value)} required />
        </div><br />

        <div>
          <label>Registration Deadline</label><br />
          <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} required />
        </div><br />

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Event"}
        </button>
      </form>
    </div>
  );
}

export default CreateEvent;