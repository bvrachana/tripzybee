import React, { useState } from "react";
import { motion } from "framer-motion";
import { Star, MapPin, ArrowRight, Heart, Search, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { toggleWishlist, useWishlist } from "../wishlistStore";

const trips = [
  {
    id: 1,
    title: "KERALA BACKWATERS LUXE",
    subtitle: "A serene journey through Kochi, Munnar, and Alleppey.",
    duration: "9 Days / 8 Nights",
    location: "South India",
    price: 16999,
    category: "Luxury",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-v3wry4iQRy53Z2IZD47U2inKeWepeeDrXQ&s",
    rating: 4.6,
  },
  {
    id: 2,
    title: "HIMALAYAN ADVENTURE",
    subtitle: "Trekking and local culture experience in Kasol and Manali.",
    duration: "7 Days / 6 Nights",
    location: "Himachal Pradesh",
    price: 8999,
    category: "Trekking",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJFJ8FLkN4ZsnyhrLGKU-x15ASNGyNGkS-Zg&s",
    rating: 4.8,
  },
  {
    id: 3,
    title: "ROYAL RAJASTHAN HERITAGE",
    subtitle: "Palaces, forts, and desert luxury in Jaipur and Udaipur.",
    duration: "9 Days / 8 Nights",
    location: "West India",
    price: 13499,
    category: "Heritage",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh3Zxqu5szqfKf90GLcomgBhVpd3dBycCBkQ&s",
    rating: 4.7,
  },
  {
    id: 4,
    title: "KASHMIR WINTER BLISS",
    subtitle: "Snowy landscapes and Shikara rides in Srinagar and Gulmarg.",
    duration: "10 Days / 9 Nights",
    location: "North India",
    price: 18500,
    category: "Luxury",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3_ZtEl6WWqKYx9td8Dmrkm0Se8Pac2ESS8Q&s",
    rating: 4.5,
  },
  {
    id: 5,
    title: "GOA BEACH RETREAT",
    subtitle: "Relaxation and nightlife along the beautiful Goan coastline.",
    duration: "5 Days / 4 Nights",
    location: "West India",
    price: 9500,
    category: "Beach",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7x7tLZBP3CQdlMFDHJazPBkd_A62EngFmlw&s",
    rating: 4.4,
  },
  {
    id: 6,
    title: "GOLDEN TRIANGLE CLASSIC",
    subtitle: "A whirlwind tour of Delhi, Agra, and Jaipur's highlights.",
    duration: "6 Days / 5 Nights",
    location: "North India",
    price: 11200,
    category: "Heritage",
    image:
      "https://www.shubhttc.com/resources/packages/1551552532golden-triangle.jpg",
    rating: 4.9,
  },
];

const categories = ["All", "Trekking", "Luxury", "Heritage", "Beach"];

const TripCard = ({ trip }) => {
  const wishlist = useWishlist();
  const isWished = wishlist.some((item) => item.id === trip.id);

  const formattedPrice = `₹${trip.price.toLocaleString("en-IN")}`;

  const handleToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(trip);
  };

  return (
    <motion.div
      className="group flex flex-col bg-white rounded-xl shadow-xl border-b-4 border-trip-dark overflow-hidden transition-all duration-300 hover:shadow-trip-dark/30 hover:border-trip-primary cursor-pointer h-full relative"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="h-56 overflow-hidden relative">
        <img
          src={trip.image}
          alt={trip.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.08]"
        />

        <button
          onClick={handleToggle}
          className="absolute top-3 right-3 p-2 bg-white/90 rounded-full shadow-lg hover:scale-110 transition-transform z-10"
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              isWished ? "text-red-600 fill-red-600" : "text-gray-400"
            }`}
          />
        </button>

        <span className="absolute top-3 left-3 text-sm font-bold text-trip-dark px-3 py-1 bg-trip-primary rounded-full flex items-center shadow-lg">
          <Star className="w-4 h-4 mr-1 fill-current" /> {trip.rating}
        </span>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-black text-trip-dark leading-tight mb-2 group-hover:text-trip-primary transition">
          {trip.title}
        </h3>
        <p className="text-sm text-gray-600 mb-4 flex-grow">{trip.subtitle}</p>

        <div className="flex justify-between items-end text-sm pt-4 border-t border-gray-100">
          <div className="flex flex-col gap-1">
            <span className="flex items-center text-gray-500">
              <Clock className="w-4 h-4 mr-1 text-trip-dark" /> {trip.duration}
            </span>
            <span className="flex items-center text-gray-500">
              <MapPin className="w-4 h-4 mr-1 text-trip-dark" /> {trip.location}
            </span>
          </div>

          <div className="text-right">
            <p className="text-3xl font-extrabold text-trip-primary">
              {formattedPrice}
            </p>
            <Link
              to={`/book/${trip.id}`}
              className="inline-flex items-center text-sm font-bold text-trip-dark hover:text-trip-primary transition mt-1"
            >
              Book Now <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export function TripsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [priceRange, setPriceRange] = useState([8000, 20000]);

  const filteredTrips = trips.filter((trip) => {
    const matchesCategory =
      selectedCategory === "All" || trip.category === selectedCategory;
    const matchesSearch =
      trip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice =
      trip.price >= priceRange[0] && trip.price <= priceRange[1];

    return matchesCategory && matchesSearch && matchesPrice;
  });

  return (
    <div className="bg-trip-light min-h-screen">
      <header className="bg-trip-dark py-16 text-center shadow-2xl">
        <h1 className="text-6xl font-black text-white mb-2">
          Explore Our <span className="text-trip-primary">Signature Trips</span>
        </h1>
        <p className="text-xl text-gray-300">
          Find the perfect itinerary customized just for you.
        </p>
      </header>

      <div className="sticky top-20 z-40 bg-white shadow-md border-b border-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="relative flex-grow">
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, city, or theme..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-trip-primary focus:border-trip-primary"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`py-2 px-4 rounded-full text-sm font-bold transition duration-200 whitespace-nowrap ${
                    selectedCategory === cat
                      ? "bg-trip-primary text-trip-dark shadow-md border-2 border-trip-dark"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <h3 className="text-2xl font-black text-trip-dark mb-8">
          Showing {filteredTrips.length} Results
        </h3>

        {filteredTrips.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
            }}
          >
            {filteredTrips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </motion.div>
        ) : (
          <div className="p-16 text-center bg-white rounded-2xl shadow-lg border-l-8 border-trip-primary">
            <p className="text-2xl text-gray-700 font-semibold">
              😔 Oops! No trips match your current filters.
            </p>
            <p className="text-gray-500 mt-2">
              Try broadening your search or selecting 'All' categories.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
