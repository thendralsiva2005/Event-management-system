const BASE_URL = "http://localhost:8080";

async function parseError(res, fallback) {
    try {
        const data = await res.json();
        if (data.fieldErrors) {
            const msgs = Object.values(data.fieldErrors);
            return msgs.length > 0 ? msgs[0] : (data.message || fallback);
        }
        return data.message || fallback;
    } catch {
        const text = await res.text().catch(() => "");
        return text || fallback;
    }
}



export async function registerUser(name, email, password) {
    const res = await fetch(`${BASE_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
    });
    if (!res.ok) throw new Error(await parseError(res, "Registration failed"));
    return res.json();
}

export async function loginUser(email, password) {
    const res = await fetch(`${BASE_URL}/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error(await parseError(res, "Invalid email or password"));
    return res.text();
}

export async function getUserById(id) {
    const res = await fetch(`${BASE_URL}/users/${id}`);
    if (!res.ok) throw new Error(await parseError(res, "Failed to fetch profile"));
    return res.json();
}

export function logoutUser() {
    localStorage.removeItem("userId");
}


export async function getAllEvents() {
    const res = await fetch(`${BASE_URL}/event/getAllEvents`);
    if (!res.ok) throw new Error(await parseError(res, "Failed to load events"));
    return res.json();
}

export async function getEventById(eventId) {
    const res = await fetch(`${BASE_URL}/event/${eventId}`);
    if (!res.ok) throw new Error(await parseError(res, "Failed to fetch event"));
    return res.json();
}

export async function createEvent(eventData) {
    const res = await fetch(`${BASE_URL}/event/createEvent`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(eventData),
    });
    if (!res.ok) throw new Error(await parseError(res, "Failed to create event"));
    return res.json();
}

export async function updateEvent(eventId, eventData) {
    const res = await fetch(`${BASE_URL}/event/${eventId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(eventData),
    });
    if (!res.ok) throw new Error(await parseError(res, "Failed to update event"));
    return res.json();
}

export async function searchEvents(keyword) {
    const res = await fetch(`${BASE_URL}/event/search?keyword=${encodeURIComponent(keyword)}`);
    if (!res.ok) throw new Error(await parseError(res, "Failed to search events"));
    return res.json();
}

export async function updateUser(id, userData) {
    const res = await fetch(`${BASE_URL}/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
    });
    if (!res.ok) throw new Error(await parseError(res, "Failed to update profile"));
    return res.text();
}

export async function deleteEvent(eventId, requestingUserId) {
    const res = await fetch(`${BASE_URL}/event/Delete/${eventId}?requestingUserId=${requestingUserId}`, {
        method: "DELETE",
    });
    if (!res.ok) throw new Error(await parseError(res, "Failed to delete event"));
    return res.text();
}


export async function bookEvent(userId, eventId) {
    const res = await fetch(`${BASE_URL}/bookingEvents/addEvents`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, eventId }),
    });
    if (!res.ok) throw new Error(await parseError(res, "Booking failed. Please try again."));
    return res.text();
}

export async function getUserBookedEvents(userId) {
    const res = await fetch(`${BASE_URL}/bookingEvents/${userId}/bookedEvents`);
    if (!res.ok) throw new Error(await parseError(res, "Failed to fetch booked events."));
    return res.json();
}

export async function cancelBooking(bookingId) {
    const res = await fetch(`${BASE_URL}/bookingEvents/${bookingId}`, {
        method: "DELETE",
    });
    if (!res.ok) throw new Error(await parseError(res, "Failed to cancel booking."));
    return res.text();
}

export async function getBookingCount(userId) {
    const res = await fetch(`${BASE_URL}/bookingEvents/${userId}/count`);
    if (!res.ok) throw new Error(await parseError(res, "Failed to get booking count."));
    return res.json();
}

