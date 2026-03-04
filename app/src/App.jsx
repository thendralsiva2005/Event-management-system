import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./page/Login";
import Home from "./page/Home";
import Event from "./page/Event";
import Profile from "./page/Profile";
import BookedEvents from "./page/BookedEvents";
import CreateEvent from "./page/CreateEvent";
function App() {
  return (
    <BrowserRouter>
      <Routes>
         <Route path="/" element={<Login />} />
         <Route path="/home" element={<Home />} />
        <Route path="/events" element={<Event />} />
         <Route path="/profile" element={<Profile />} />
         <Route path="/booked-events" element={<BookedEvents />} />
         <Route path="/create-event" element={<CreateEvent />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;