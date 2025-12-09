import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Users,
  Mail,
  Phone,
  CreditCard,
  Lock,
  ArrowRight,
  MapPin,
  Clock,
  DollarSign,
  CheckCircle,
} from "lucide-react";

const mockTrip = {
  id: 3,
  title: "ROYAL RAJASTHAN HERITAGE",
  duration: "9 Days / 8 Nights",
  location: "Jaipur, Udaipur, Jaisalmer",
  basePrice: 13499,
  image:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTw8NRKUDJVaVmLkeXxv5ef5jWQg5vG4aAOzRDULdOFglMqt7WIAHpi51IWJF4P0SIy1NI&usqp=CAU",
  packageInclusions: [
    "Accommodation in Heritage Haveli hotels",
    "Daily breakfast and dinner",
    "Private AC car for transfers",
    "Guided tours of forts and palaces",
    "Camel safari experience",
  ],
};

const FormField = ({
  label,
  type = "text",
  icon: Icon,
  value,
  onChange,
  placeholder,
  required = true,
}) => (
  <div className="mb-6">
    <label className="block text-sm font-bold text-trip-dark mb-2">
      {label}
    </label>
    <div className="relative">
      <Icon className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-trip-primary focus:border-trip-primary transition duration-200 text-gray-800"
      />
    </div>
  </div>
);

export function BookNowPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    adults: 2,
    children: 0,
    departureDate: "",
  });

  const inclusionsCost = 0;
  const serviceFee = 899;
  const totalGuests = formData.adults + formData.children;
  const calculatedPrice = mockTrip.basePrice * formData.adults;
  const totalPayable = calculatedPrice + serviceFee + inclusionsCost;

  const formattedTotal = `₹${totalPayable.toLocaleString("en-IN")}`;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Booking Confirmed! Total Payable: ${formattedTotal}`);
    // Add actual booking logic here (API call, payment processing etc.)
  };

  return (
    <div className="bg-trip-light min-h-screen">
      {/* Page Header */}
      <header className="bg-white py-10 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-trip-dark">
            Secure Your Trip
          </h1>
          <p className="text-xl text-gray-600 mt-1">
            Booking for:{" "}
            <span className="font-bold text-trip-primary">
              {mockTrip.title}
            </span>
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <motion.div
          className="lg:col-span-2 bg-white p-8 md:p-12 rounded-2xl shadow-2xl border-t-8 border-trip-primary"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-black text-trip-dark mb-8">
            1. Guest & Departure Details
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <FormField
                label="Full Name (Lead Traveler)"
                icon={Users}
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="E.g., Rohan Varma"
              />
              <FormField
                label="Email Address"
                type="email"
                icon={Mail}
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="rohan@example.com"
              />
              <FormField
                label="Phone Number"
                type="tel"
                icon={Phone}
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
              />
              <FormField
                label="Preferred Departure Date"
                type="date"
                icon={Calendar}
                name="departureDate"
                value={formData.departureDate}
                onChange={handleChange}
              />
            </div>

            <h3 className="text-2xl font-black text-trip-dark mb-6 mt-8">
              Travelers
            </h3>
            <div className="grid grid-cols-2 gap-6 mb-10">
              <FormField
                label="Adults (12+ years)"
                type="number"
                icon={Users}
                name="adults"
                value={formData.adults}
                onChange={handleChange}
                min="1"
                required={true}
              />
              <FormField
                label="Children (0-11 years)"
                type="number"
                icon={Users}
                name="children"
                value={formData.children}
                onChange={handleChange}
                min="0"
                required={false}
              />
            </div>

            <h2 className="text-3xl font-black text-trip-dark mb-8">
              2. Payment & Confirmation
            </h2>

            <div className="p-8 bg-gray-50 rounded-xl border border-gray-200 mb-10">
              <h3 className="text-xl font-bold text-trip-dark mb-4 flex items-center">
                <CreditCard className="w-5 h-5 mr-3 text-trip-primary" /> Pay
                via Secure Razorpay
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Your total payment of **{formattedTotal}** will be securely
                processed by Razorpay.
              </p>

              <div className="flex items-center text-green-600 font-semibold text-sm">
                <Lock className="w-4 h-4 mr-2" />
                100% Secure Transaction. Details encrypted.
              </div>
            </div>

            <button
              type="submit"
              className="w-full btn-primary flex items-center justify-center text-xl"
            >
              Proceed to Payment ({formattedTotal}){" "}
              <ArrowRight className="w-6 h-6 ml-3" />
            </button>
          </form>
        </motion.div>

        <motion.aside
          className="lg:col-span-1 p-8 bg-trip-dark text-white rounded-2xl shadow-2xl h-fit sticky top-24"
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-2xl font-black text-trip-primary mb-6">
            Trip Summary
          </h2>

          <img
            src={mockTrip.image}
            alt={mockTrip.title}
            className="w-full h-40 object-cover rounded-lg mb-6 shadow-md"
          />

          <p className="text-xl font-extrabold text-white mb-4">
            {mockTrip.title}
          </p>

          <div className="space-y-2 text-gray-300 text-sm border-b border-gray-600 pb-4 mb-4">
            <p className="flex items-center">
              <MapPin className="w-4 h-4 mr-3 text-trip-primary" />{" "}
              {mockTrip.location}
            </p>
            <p className="flex items-center">
              <Clock className="w-4 h-4 mr-3 text-trip-primary" />{" "}
              {mockTrip.duration}
            </p>
            <p className="flex items-center">
              <Users className="w-4 h-4 mr-3 text-trip-primary" /> Travelers:{" "}
              {totalGuests}
            </p>
          </div>

          <h3 className="text-xl font-bold text-white mb-3 mt-6">
            Price Breakdown
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>
                Base Price ({formData.adults} Adults x ₹
                {mockTrip.basePrice.toLocaleString("en-IN")})
              </span>
              <span>₹{calculatedPrice.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between">
              <span>Service Fee & Tax</span>
              <span>₹{serviceFee.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between font-extrabold text-xl pt-4 border-t border-gray-600 text-trip-primary">
              <span>Total Payable</span>
              <span>{formattedTotal}</span>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-gray-600">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center">
              <CheckCircle className="w-5 h-5 mr-2 text-trip-primary" /> Package
              Includes
            </h3>
            <ul className="text-xs space-y-1 text-gray-400">
              {mockTrip.packageInclusions.map((item, index) => (
                <li key={index} className="flex items-start">
                  <ArrowRight className="w-3 h-3 mt-1 mr-2 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.aside>
      </main>
    </div>
  );
}
