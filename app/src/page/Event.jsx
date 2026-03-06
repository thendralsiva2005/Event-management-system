import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllEvents, bookEvent, searchEvents, getBookingCount, deleteEvent } from "../api";

function Event() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");
  const [searching, setSearching] = useState(false);
  const [bookingCount, setBookingCount] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    getAllEvents()
      .then(setEvents)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));

    if (userId) {
      getBookingCount(Number(userId))
        .then(setBookingCount)
        .catch(() => { });
    }
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!keyword.trim()) {
      getAllEvents().then(setEvents).catch((err) => setError(err.message));
      return;
    }
    setSearching(true);
    setError("");
    try {
      const results = await searchEvents(keyword.trim());
      setEvents(results);
    } catch (err) {
      setError(err.message);
    } finally {
      setSearching(false);
    }
  };

  const handleClearSearch = () => {
    setKeyword("");
    setLoading(true);
    getAllEvents()
      .then(setEvents)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  const handleBook = async (eventId) => {
    setSuccess("");
    setError("");
    if (!userId || isNaN(Number(userId))) {
      setError("You must be logged in to book an event.");
      return;
    }
    try {
      await bookEvent(Number(userId), eventId);
      setSuccess("Event booked successfully!");
      const count = await getBookingCount(Number(userId));
      setBookingCount(count);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (eventId) => {
    setSuccess("");
    setError("");
    if (!userId) {
      setError("You must be logged in.");
      return;
    }
    setDeletingId(eventId);
    try {
      await deleteEvent(eventId, Number(userId));
      setSuccess("Event deleted successfully.");
      setEvents((prev) => prev.filter((e) => e.eventId !== eventId));
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) return <p style={{ padding: "20px" }}>Loading events...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Events</h1>
        <button onClick={() => navigate("/home")}>Back to Home</button>
      </div>

      {bookingCount !== null && (
        <p>You have booked <strong>{bookingCount}</strong> event(s) so far.</p>
      )}

      <form onSubmit={handleSearch} style={{ marginBottom: "16px", display: "flex", gap: "8px" }}>
        <input
          type="text"
          placeholder="Search by title or location..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button type="submit" disabled={searching}>
          {searching ? "Searching..." : "Search"}
        </button>
        <button type="button" onClick={handleClearSearch}>
          Clear
        </button>
      </form>

      {success && <p style={{ color: "green" }}>{success}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {events.length === 0 ? (
        <p>No events found.</p>
      ) : (
        events.map((event) => (
          <div key={event.eventId} style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "6px"
          }}>
            <h3>{event.title}</h3>
            <p>{event.description}</p>
            <p>Date: {event.eventDate}</p>
            <p>Location: {event.location}</p>
            <p>Capacity: {event.capacity}</p>
            <p>Register by: {event.registrationDeadline}</p>
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => handleBook(event.eventId)}>Book Event</button>
              {String(event.userId) === String(userId) && (
                <button
                  onClick={() => handleDelete(event.eventId)}
                  disabled={deletingId === event.eventId}
                >
                  {deletingId === event.eventId ? "Deleting..." : "Delete Event"}
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Event;