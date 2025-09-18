// src/app/page.tsx
"use client";

import React from "react";

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white">
      {/* Navbar */}
      <header className="w-full fixed top-0 bg-black/60 backdrop-blur-md shadow-md z-20">
        <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-bold text-red-500">My Website</h1>
          <ul className="flex space-x-6 font-medium">
            <li><a href="/" className="hover:text-red-400 transition">Home</a></li>
            <li><a href="/about" className="hover:text-yellow-400 transition">About</a></li>
            <li><a href="/contact" className="hover:text-green-400 transition">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* HOME Section */}
      <main className="pt-24 min-h-[80vh] flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-5xl font-extrabold mb-6 text-red-500 animate-bounce">
          Welcome to games word 🎉
        </h2>
        <p className="text-lg max-w-2xl mb-8 text-gray-300">
          
          1000+ games
        </p>
        <button className="px-6 py-3 bg-red-600 rounded-lg shadow hover:bg-red-700 transition">
          Get Started
        </button>
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-sm text-gray-400 bg-black/80">
        © 2025 My Website. All rights reserved.
      </footer>
    </div>
  );
};

export default HomePage;
