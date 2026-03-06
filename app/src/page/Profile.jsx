import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUserById, getBookingCount, logoutUser, updateUser } from "../api";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bookingCount, setBookingCount] = useState(null);


  const [editMode, setEditMode] = useState(false);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editPassword, setEditPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      setError("Not logged in.");
      setLoading(false);
      return;
    }
    Promise.all([
      getUserById(userId),
      getBookingCount(Number(userId)),
    ])
      .then(([userData, count]) => {
        setUser(userData);
        setBookingCount(count);
        setEditName(userData.name);
        setEditEmail(userData.email);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  const handleEditSave = async (e) => {
    e.preventDefault();
    setSaveMessage("");
    setError("");
    const userId = localStorage.getItem("userId");
    setSaving(true);
    try {
      await updateUser(userId, {
        name: editName,
        email: editEmail,
        password: editPassword || user.password,
      });
      setSaveMessage("Profile updated successfully!");
      setUser((prev) => ({ ...prev, name: editName, email: editEmail }));
      setEditMode(false);
      setEditPassword("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    setEditName(user.name);
    setEditEmail(user.email);
    setEditPassword("");
    setError("");
  };

  if (loading) return <p style={{ padding: "20px" }}>Loading profile...</p>;
  if (error && !user) return <p style={{ padding: "20px", color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Profile</h1>
        <div style={{ display: "flex", gap: "8px" }}>
          <button onClick={() => navigate("/home")}>Back to Home</button>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {saveMessage && <p style={{ color: "green" }}>{saveMessage}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!editMode ? (
        <div style={{ border: "1px solid #ccc", padding: "20px", borderRadius: "6px", width: "300px" }}>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          {bookingCount !== null && (
            <p><strong>Total Bookings:</strong> {bookingCount}</p>
          )}
          <br />
          <button onClick={() => setEditMode(true)}>Edit Profile</button>
        </div>
      ) : (
        <div style={{ border: "1px solid #ccc", padding: "20px", borderRadius: "6px", width: "300px" }}>
          <h3>Edit Profile</h3>
          <form onSubmit={handleEditSave}>
            <div>
              <label>Name</label><br />
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                required
              />
            </div>
            <br />
            <div>
              <label>Email</label><br />
              <input
                type="email"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
                required
              />
            </div>
            <br />
            <div>
              <label>New Password <small>(leave blank to keep current)</small></label><br />
              <input
                type="password"
                placeholder="New password (optional)"
                value={editPassword}
                onChange={(e) => setEditPassword(e.target.value)}
              />
            </div>
            <br />
            <div style={{ display: "flex", gap: "8px" }}>
              <button type="submit" disabled={saving}>
                {saving ? "Saving..." : "Save Changes"}
              </button>
              <button type="button" onClick={handleCancelEdit}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Profile;