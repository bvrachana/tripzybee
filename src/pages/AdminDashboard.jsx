import React from "react";
import { Users, BookOpen, MapPin, CreditCard } from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    {
      name: "Total Users",
      value: 128,
      icon: Users,
      color: "bg-teal-100 text-teal-600",
    },
    {
      name: "Total Bookings",
      value: 256,
      icon: BookOpen,
      color: "bg-orange-100 text-orange-600",
    },
    {
      name: "Trips Available",
      value: 32,
      icon: MapPin,
      color: "bg-indigo-100 text-indigo-600",
    },
    {
      name: "Revenue",
      value: "₹4,50,000",
      icon: CreditCard,
      color: "bg-green-100 text-green-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.name}
              className="p-6 rounded-2xl bg-white shadow hover:shadow-lg transition"
            >
              <div className="flex items-center mb-4">
                <div className={`p-3 rounded-full ${stat.color} mr-3`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">{stat.name}</p>
                  <p className="text-xl font-bold">{stat.value}</p>
                </div>
              </div>
              <button className="px-4 py-2 rounded-lg bg-teal-500 text-white hover:bg-teal-600 transition">
                View Details
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
