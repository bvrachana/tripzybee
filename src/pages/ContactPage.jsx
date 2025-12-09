import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Send,
  User,
  MessageSquare,
  Globe,
} from "lucide-react";

// --- Reusable Form Field Component ---
const FormField = ({
  label,
  type = "text",
  icon: Icon,
  name,
  value,
  onChange,
  placeholder,
  required = true,
}) => (
  <div className="mb-6">
    <label
      htmlFor={name}
      className="block text-sm font-bold text-trip-dark mb-2"
    >
      {label}
    </label>
    <div className="relative">
      <Icon className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
      {type === "textarea" ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          rows="4"
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-trip-primary focus:border-trip-primary transition duration-200 text-gray-800 resize-none"
        />
      ) : (
        <input
          id={name}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-trip-primary focus:border-trip-primary transition duration-200 text-gray-800"
        />
      )}
    </div>
  </div>
);

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Message sent by ${formData.name}! (Simulated submission)`);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="bg-trip-light min-h-screen font-sans">
      <header className="bg-trip-dark py-20 text-center shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h1
            className="text-6xl font-black text-white mb-2"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Get In <span className="text-trip-primary">Touch</span>
          </motion.h1>
          <motion.p
            className="text-xl text-gray-300"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            We're here to answer your questions and start planning your next
            journey.
          </motion.p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <motion.div
          className="lg:col-span-2 bg-white p-8 md:p-12 rounded-2xl shadow-2xl border-t-8 border-trip-primary"
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-black text-trip-dark mb-8">
            Send Us a Message
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                label="Your Full Name"
                icon={User}
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="E.g., Arjun Desai"
              />
              <FormField
                label="Your Email Address"
                type="email"
                icon={Mail}
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="arjun@example.com"
              />
            </div>

            <FormField
              label="Subject"
              icon={MessageSquare}
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="I have a question about a trip..."
            />

            <FormField
              label="Message"
              type="textarea"
              icon={Send}
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your detailed inquiry here..."
            />

            <motion.button
              type="submit"
              className="w-full btn-primary flex items-center justify-center text-lg mt-4"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              Send Message <ArrowRight className="w-5 h-5 ml-3" />
            </motion.button>
          </form>
        </motion.div>

        <motion.aside
          className="lg:col-span-1 p-8 bg-gray-50 rounded-2xl shadow-xl h-fit border-l-4 border-trip-dark"
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-2xl font-black text-trip-dark mb-6">
            Contact Information
          </h2>

          <div className="space-y-6 mb-10">
            <div className="flex items-start">
              <Mail className="w-6 h-6 mr-4 mt-1 text-trip-primary flex-shrink-0" />
              <div>
                <h3 className="font-bold text-lg text-trip-dark">
                  Email Support
                </h3>
                <p className="text-gray-600">contact@tripzybee.com</p>
              </div>
            </div>

            <div className="flex items-start">
              <Phone className="w-6 h-6 mr-4 mt-1 text-trip-primary flex-shrink-0" />
              <div>
                <h3 className="font-bold text-lg text-trip-dark">
                  Call Us Anytime
                </h3>
                <p className="text-gray-600">+91 123 456 7890 (24/7)</p>
              </div>
            </div>

            <div className="flex items-start">
              <MapPin className="w-6 h-6 mr-4 mt-1 text-trip-primary flex-shrink-0" />
              <div>
                <h3 className="font-bold text-lg text-trip-dark">
                  Our Headquarters
                </h3>
                <p className="text-gray-600">
                  5th Floor, Travel Tower, Sector 45,
                  <br />
                  Gurugram, Haryana, India
                </p>
              </div>
            </div>
          </div>

          <div className="h-60 bg-gray-200 rounded-xl flex items-center justify-center border border-gray-300 shadow-inner">
            <Globe className="w-16 h-16 text-gray-400" />
          </div>

          <p className="text-xs text-center text-gray-500 mt-4">
            Office hours: Mon - Fri, 9:00 AM to 6:00 PM IST
          </p>
        </motion.aside>
      </main>
    </div>
  );
}
