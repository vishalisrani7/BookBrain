import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#181E4A] relative border-t border-gray-200 text-white font-robo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 text-white">
        
        <div>
          <h3 className="text-xl font-semibold mb-4 hover:text-yellow-400 transition duration-300 cursor-pointer">
            About Us
          </h3>
          <p className="text-sm leading-relaxed transition duration-300 hover:text-gray-300 cursor-default">
            BOOKBRAIN PVT Ltd is the leading provider of the finest quality rubber moulds
            for pavers, floor tiles, curbstones, wall tiles, cover blocks, rubber moulds
            for compound walls and customized designs...
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4 hover:text-yellow-400 transition duration-300 cursor-pointer">
            Information
          </h3>
          <ul className="space-y-2 text-sm">
            {["Home", "About Us", "Product", "Contact Us"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="hover:text-yellow-400 hover:underline transition duration-300 block"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4 hover:text-yellow-400 transition duration-300 cursor-pointer">
            Store Information
          </h3>
          <ul className="text-sm space-y-2">
            <li>
              <span className="inline-block transition duration-300 hover:text-gray-300 cursor-default">
                E-18, Industrial Estate, Makhupura,<br />
                Behind Nexa Showroom, Parbatpura,<br />
                Ajmer-305002 (Raj.)
              </span>
            </li>
            <li className="hover:text-yellow-400 transition duration-300 cursor-pointer">
              📞 (+91) 701-463-8667
            </li>
            <li className="hover:text-yellow-400 transition duration-300 cursor-pointer">
              ✉️ info.bookbrain@gmail.com
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/20 bg-[#111111] py-4 text-center text-sm text-white hover:text-yellow-400 transition duration-300">
        Copyright 2024, All Rights Reserved.
      </div>

      <a
        href="https://wa.me/917014638667"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 left-4 z-50"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          className="w-12 h-12 hover:scale-110 transition-transform duration-300"
        />
      </a>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 z-50 w-10 h-10 rounded-full border border-blue flex items-center justify-center hover:bg-black hover:text-white transition duration-300"
      >
        ↑
      </button>
    </footer>
  );
};

export default Footer;
