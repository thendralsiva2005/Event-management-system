import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getUserBookedEvents, cancelBooking } from "../api";

function BookedEvents() {
  const navigate = useNavigate();
  const [bookedEvents, setBookedEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);
  const [message, setMessage] = useState("");

  const userId = localStorage.getItem("userId");

  const fetchBookedEvents = async () => {
    try {
      const data = await getUserBookedEvents(userId);
      setBookedEvents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookedEvents();
  }, [userId]);

  const handleCancel = async (bookingId) => {
    setMessage("");
    setError("");
    setCancellingId(bookingId);
    try {
      await cancelBooking(bookingId);
      setMessage("Booking cancelled successfully.");
      setBookedEvents((prev) => prev.filter((e) => e.bookingId !== bookingId));
    } catch (err) {
      setError(err.message);
    } finally {
      setCancellingId(null);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>My Booked Events</h1>
        <button onClick={() => navigate("/home")}>Back to Home</button>
      </div>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {bookedEvents.length === 0 ? (
        <div>
          <p>No booked events found.</p>
          <button onClick={() => navigate("/events")}>Browse Events</button>
        </div>
      ) : (
        <div>
          {bookedEvents.map((event) => (
            <div key={event.bookingId} style={{ border: "1px solid #ccc", padding: "16px", marginBottom: "12px", borderRadius: "8px" }}>
              <h3>{event.title}</h3>
              <p>{event.description}</p>
              <p><strong>Location:</strong> {event.location}</p>
              <p><strong>Date:</strong> {event.eventDate}</p>
              <p><strong>Capacity:</strong> {event.capacity}</p>
              <button
                onClick={() => handleCancel(event.bookingId)}
                disabled={cancellingId === event.bookingId}
              >
                {cancellingId === event.bookingId ? "Cancelling..." : "Cancel Booking"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BookedEvents;