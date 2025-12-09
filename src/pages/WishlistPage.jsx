import React from "react";
import { motion } from "framer-motion";
import { useWishlist, toggleWishlist } from "../wishlistStore";
import {
  Heart,
  MapPin,
  Clock,
  DollarSign,
  XCircle,
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";

const ACCENT_COLOR_HEX = "#FFC700";
const PRIMARY_COLOR_HEX = "#4A5568";

export default function WishlistPage() {
  const wishlist = useWishlist();

  const handleRemove = (trip) => {
    toggleWishlist(trip);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-6xl font-extrabold text-[#4A5568] mb-4 text-center">
            Your Travel Wishlist 🌟
          </h1>
          <p className="text-xl text-gray-600 mb-12 text-center">
            {wishlist.length} exotic trips waiting for your booking.
          </p>
        </motion.div>

        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center text-lg font-medium text-[#4A5568] hover:text-[#FFC700] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" /> Continue Exploring
          </Link>
        </div>

        {wishlist.length === 0 ? (
          <div className="text-center p-20 bg-white rounded-xl shadow-lg border-2 border-dashed border-gray-300">
            <Heart className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-3xl font-bold text-gray-700 mb-2">
              Your Wishlist is Empty
            </h3>
            <p className="text-lg text-gray-500">
              Tap the heart icon on any trip to save it here for later!
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {wishlist.map((trip, index) => (
              <motion.div
                key={trip.id}
                className="flex flex-col md:flex-row bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 transition-all duration-300 hover:shadow-2xl"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                {/* Image */}
                <div className="md:w-1/3 w-full h-64 md:h-auto relative">
                  <img
                    src={trip.image}
                    alt={trip.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-4 left-4 text-sm font-bold text-white px-3 py-1 bg-[#4A5568]/80 rounded-full shadow-lg">
                    {trip.location}
                  </span>
                </div>

                {/* Content */}
                <div className="md:w-2/3 p-6 flex flex-col justify-between">
                  <div>
                    <h2 className="text-3xl font-black text-[#4A5568] mb-2">
                      {trip.title}
                    </h2>
                    <p className="text-gray-600 mb-4">{trip.subtitle}</p>

                    <div className="flex items-center space-x-6 text-gray-500 text-sm mb-6">
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1 text-[#FFC700]" />{" "}
                        {trip.duration}
                      </span>
                      <span className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1 text-[#FFC700]" />{" "}
                        {trip.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <p className="text-4xl font-extrabold text-[#FFC700]">
                      {trip.price}
                    </p>

                    <div className="flex space-x-3">
                      <button
                        onClick={() => handleRemove(trip)}
                        className="inline-flex items-center px-4 py-2 text-sm font-bold text-red-600 bg-red-100 rounded-lg transition-colors hover:bg-red-200"
                      >
                        <XCircle className="w-4 h-4 mr-1" /> Remove
                      </button>
                      <Link
                        to={`/trip/${trip.id}`}
                        className="inline-flex items-center px-4 py-2 text-sm font-bold text-white bg-[#4A5568] rounded-lg transition-colors hover:bg-gray-700"
                      >
                        Book Now{" "}
                        <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
