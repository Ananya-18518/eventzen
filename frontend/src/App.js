import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import EmojiBackground from "./components/EmojiBackground";
import Landing from "./pages/Landing";
import RoleSelect from "./pages/RoleSelect";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import EventList from "./pages/EventList";
import EventDetails from "./pages/EventDetails";
import MyRegistrations from "./pages/MyRegistrations";
import Profile from "./pages/Profile";
import AdminEvents from "./pages/AdminEvents";
import AdminVendors from "./pages/AdminVendors";
import AdminEventDetails from "./pages/AdminEventDetails";
// import AdminEventList from "./pages/AdminEventList";
import AdminAttendees from "./pages/AdminAttendees";
import AdminBudget from "./pages/AdminBudget";
import FloatingElements from "./components/FloatingElements";

function App() {
  return (
    
    <Router>
      <EmojiBackground />
      <FloatingElements />
      <Navbar />
      
      <Routes>
      
        <Route path="/" element={<Landing />} />
        <Route path="/roles" element={<RoleSelect />} />
        <Route path="/dashboard/user" element={<UserDashboard />} />
        <Route path="/dashboard/admin" element={<AdminDashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/events" element={<EventList />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/my-registrations" element={<MyRegistrations />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin/events" element={<AdminEvents />} />
        <Route path="/admin/vendors" element={<AdminVendors />} />

        <Route path="/admin/events/:id" element={<AdminEventDetails />} /> // admin

        <Route path="/admin/events/:id/attendees" element={<AdminAttendees />} />
        <Route path="/admin/budget" element={<AdminBudget />} />
      </Routes>
     
      <Footer />
    </Router>
    
  );
}

export default App;