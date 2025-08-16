// src/components/Header.jsx
import React from "react";
import { FaCode } from "react-icons/fa";
import { Link } from "react-router-dom";

export const Header = () => {
  return (
    <header className="bg-gray-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 hover:opacity-80">
          <FaCode className="text-blue-400 text-2xl" />
          <span className="font-bold text-lg">CollabCode</span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex space-x-6">
          <Link
            to="/"
            className="hover:text-blue-400 transition-colors duration-200"
          >
            Home
          </Link>
          <Link
            to="/editor"
            className="hover:text-blue-400 transition-colors duration-200"
          >
            Editor
          </Link>
          <Link
            to="/about"
            className="hover:text-blue-400 transition-colors duration-200"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="hover:text-blue-400 transition-colors duration-200"
          >
            Contact
          </Link>
        </nav>

        {/* Auth Buttons */}
        <div className="flex space-x-3">
          <Link
            to="/login"
            className="px-4 py-1 border border-blue-400 text-blue-400 rounded-lg hover:bg-blue-400 hover:text-white transition"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="px-4 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </header>
  );
}