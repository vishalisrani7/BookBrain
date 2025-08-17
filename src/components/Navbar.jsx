import React, { useState } from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaPhoneAlt, FaEnvelope, FaBars, FaTimes, FaYoutube } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full">
      <div className="bg-[#181E4A] text-white text-sm font-pac">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center px-4 md:px-6 py-3 md:py-2 gap-2 md:gap-0">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center md:text-left">
            <span className="flex items-center gap-2">
              <FaPhoneAlt className="text-xs" />
              +91 701-463-8667
            </span>
            <span className="flex items-center gap-2">
              <FaEnvelope className="text-xs" />
              info.bookbrain@gmail.com
            </span>
          </div>

          <div className="flex items-center gap-3 justify-center md:justify-end">
            <span className="hidden md:inline">Follow Us:</span>
            <a href="https://www.facebook.com/people/Vikas-Sharma/100091329286316/?mibextid=LQQJ4d" className="hover:text-gray-200 transition">
              <FaFacebookF />
            </a>
            <a href="https://www.youtube.com/embed/JGfU5EMCpnw?si=dcfJp8wdPtXJuPod" className="hover:text-gray-200 transition"><FaYoutube/></a>
            <a href="https://www.instagram.com/bookbrain_pvt_ltd/?igsh=MWt0N3A0bzRoMmNraQ%3D%3D&utm_source=qr" className="hover:text-gray-200 transition">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      <div className="bg-white shadow-md font-robo">
        <div className="container mx-auto flex justify-between items-center px-4 md:px-6 py-4">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Book Brain Logo" className="h-14 md:h-22" />
          </div>

          <nav className="hidden md:flex gap-8 font-bold text-gray-700 text-xl">
            <a href="/" className="hover:text-blue-600 transition">Home</a>
            <a href="/about" className="hover:text-blue-600 transition">About Us</a>
            <a href="/products" className="hover:text-blue-600 transition">Products</a>
            <a href="/contact" className="hover:text-blue-600 transition">Contact Us</a>
          </nav>

          <a
            href="tel:+917014638667"
            className="hidden md:inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-full font-medium shadow hover:shadow-lg transition"
          >
            Contact
          </a>

          <div className="md:hidden flex items-center">
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-gray-700 text-2xl">
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white shadow-lg">
            <nav className="flex flex-col gap-4 px-4 py-4 font-bold text-gray-700">
              <a href="/" className="hover:text-blue-600 transition" onClick={() => setMenuOpen(false)}>Home</a>
              <a href="/about" className="hover:text-blue-600 transition" onClick={() => setMenuOpen(false)}>About Us</a>
              <a href="/products" className="hover:text-blue-600 transition" onClick={() => setMenuOpen(false)}>Products</a>
              <a href="/contact" className="hover:text-blue-600 transition" onClick={() => setMenuOpen(false)}>Contact</a>
              <a
                href="tel:+917014638667"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-full font-medium shadow hover:shadow-lg transition text-center"
              >
                Contact
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
