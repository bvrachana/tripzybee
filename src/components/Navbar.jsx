import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Heart, User, PlaneTakeoff } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleLinkClick = () => {
    setOpen(false);
  };

  const desktopNavLinkClasses =
    "relative py-1 text-gray-700 font-bold transition duration-200 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:w-0 after:h-[3px] after:bg-trip-dark after:transition-all after:duration-300 after:rounded-full hover:text-trip-dark hover:after:w-full hover:after:left-0";

  return (
    <nav className="bg-trip-primary text-trip-dark shadow-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center h-20">
        <Link
          to="/"
          className="flex items-center font-extrabold text-3xl text-trip-dark tracking-wide group"
        >
          <PlaneTakeoff className="w-7 h-7 mr-2 text-trip-dark transition-transform duration-300 group-hover:rotate-12" />
          <span className="text-trip-dark">Tripzybee</span>
        </Link>

        <div className="hidden md:flex space-x-10 items-center text-base font-medium">
          <Link to="/" className={desktopNavLinkClasses}>
            Home
          </Link>
          <Link to="/trips" className={desktopNavLinkClasses}>
            Trips
          </Link>
          <Link to="/about" className={desktopNavLinkClasses}>
            About
          </Link>
          <Link to="/contact" className={desktopNavLinkClasses}>
            Contact
          </Link>
          <Link
            to="/wishlist"
            className="flex items-center text-gray-700 hover:text-red-600 transition duration-200"
            title="Wishlist"
          >
            <Heart className="w-5 h-5 mr-1 text-red-600 fill-red-600/50 hover:fill-red-700 transition-colors" />
            <span className="hidden lg:inline font-bold">Wishlist</span>
          </Link>

          <Link
            to="/login"
            className="flex items-center px-6 py-2.5 bg-trip-dark text-white font-bold rounded-full text-sm uppercase tracking-wider hover:bg-gray-700 transition duration-200 shadow-lg transform hover:scale-[1.05]"
          >
            <User className="w-4 h-4 mr-2" />
            Login
          </Link>
        </div>

        <div className="md:hidden">
          <button onClick={() => setOpen(!open)} aria-label="Toggle Menu">
            <Menu className="w-8 h-8 text-trip-dark" />
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden px-6 pb-6 pt-4 flex flex-col space-y-4 text-base bg-yellow-500 transition-all duration-300 ease-in-out">
          <Link
            to="/"
            onClick={handleLinkClick}
            className="block py-2 text-trip-dark font-bold hover:bg-yellow-600 rounded-md transition px-3"
          >
            Home
          </Link>
          <Link
            to="/trips"
            onClick={handleLinkClick}
            className="block py-2 text-trip-dark font-bold hover:bg-yellow-600 rounded-md transition px-3"
          >
            Trips
          </Link>
          <Link
            to="/about"
            onClick={handleLinkClick}
            className="block py-2 text-trip-dark font-bold hover:bg-yellow-600 rounded-md transition px-3"
          >
            About
          </Link>
          <Link
            to="/contact"
            onClick={handleLinkClick}
            className="block py-2 text-trip-dark font-bold hover:bg-yellow-600 rounded-md transition px-3"
          >
            Contact
          </Link>
          <Link
            to="/wishlist"
            onClick={handleLinkClick}
            className="flex items-center py-2 text-trip-dark font-bold hover:bg-yellow-600 rounded-md transition px-3"
          >
            <Heart className="w-5 h-5 mr-3 text-red-600" /> Wishlist
          </Link>
          <Link
            to="/login"
            onClick={handleLinkClick}
            className="block mt-4 px-4 py-3 text-center bg-trip-dark text-white font-bold rounded-lg hover:bg-gray-700 transition shadow-lg uppercase"
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
}
