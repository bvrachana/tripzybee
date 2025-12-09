import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminDashboard from "./pages/AdminDashboard";
import NotFoundPage from "./pages/NotFoundPage";
import { TripsPage } from "./pages/TripsPage";
import WishlistPage from "./pages/WishlistPage";
import { BookNowPage } from "./pages/BookingForm";

export default function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/trips" element={<TripsPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/booking" element={<BookNowPage />} />
      </Routes>
    </div>
  );
}
