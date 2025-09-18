// src/app/about/page.tsx
"use client";

import React from "react";

const AboutPage: React.FC = () => {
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

      {/* Main Content */}
      <main className="pt-24 text-center px-6">
        <h2 className="text-5xl font-extrabold mb-6 text-yellow-400">
          About Us ✨
        </h2>
        <p className="text-lg max-w-3xl mx-auto text-gray-300 mb-8">
          This is the About Page.  
          Here you can write details about your website, your purpose, or your team.  
        </p>

        <div className="max-w-4xl mx-auto grid gap-6 sm:grid-cols-2 mt-10">
          <div className="p-6 bg-gray-800 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-red-400 mb-2">Our Mission</h3>
            <p className="text-gray-300">We aim to provide the best movies, cartoons and entertainment content in a simple way.</p>
          </div>

          <div className="p-6 bg-gray-800 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-green-400 mb-2">Our Vision</h3>
            <p className="text-gray-300">To make MovieBox your favorite online spot for endless fun and learning.</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-sm text-gray-400 bg-black/80 mt-20">
        © 2025 My Website. All rights reserved.
      </footer>
    </div>
  );
};

export default AboutPage;
