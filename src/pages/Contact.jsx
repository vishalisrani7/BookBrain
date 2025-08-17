import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser"; 
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

const contactInfo = {
  phone: "+91 701-463-8667",
  email: "info.bookbrain@gmail.com",
  address:
    "Plot No. 36,37 Sector - C, Behind Padmini Resort, Badgaon, Ajmer. Contact:- +91 9252303982",
};

export default function ContactPage() {
  const formRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_bsy2s2r",        
        "template_lqc3vw6",       
        formRef.current,
        "LRG5xJCiBSmlLrzWe"       
      )
      .then(
        () => {
          alert("Message sent successfully!");
          formRef.current.reset();
        },
        (error) => {
          alert("Failed to send message: " + error.text);
        }
      );
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 overflow-hidden z-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url('/wave.jpg')`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/60 via-purple-100/70 to-purple-200/80"></div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row mb-12"
        >
          <div className="bg-blue-700 text-white w-full md:w-2/5 p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-6 font-mozilla">Contact Information</h2>
              <div className="space-y-6 text-lg">
                <div className="flex items-start space-x-4">
                  <FaPhoneAlt className="text-xl text-gray-400 mt-1" />
                  <p className="font-semibold font-lib">{contactInfo.phone}</p>
                </div>
                <div className="flex items-start space-x-4">
                  <FaEnvelope className="text-xl text-gray-400 mt-1" />
                  <p className="font-semibold font-lib">{contactInfo.email}</p>
                </div>
                <div className="flex items-start space-x-4">
                  <FaMapMarkerAlt className="text-3xl text-gray-400 mt-1" />
                  <p className="font-semibold font-lib">{contactInfo.address}</p>
                </div>
              </div>
            </div>

            <div className="flex space-x-4 mt-8">
              <a href="https://www.facebook.com/people/Vikas-Sharma/100091329286316/?mibextid=LQQJ4d" className="text-white transition"><FaFacebook size={28} /></a>
              <a href="https://www.instagram.com/bookbrain_pvt_ltd/?igsh=MWt0N3A0bzRoMmNraQ%3D%3D&utm_source=qr" className="text-white transition"><FaInstagram size={28} /></a>
              <a href="https://www.youtube.com/embed/JGfU5EMCpnw?si=dcfJp8wdPtXJuPod" className="text-white transition"><FaYoutube size={28} /></a>
            </div>
          </div>

          <div className="w-full md:w-3/5 p-8 bg-white">
            <h3 className="text-3xl font-bold mb-6 text-gray-800 font-lib">
              We would love to hear from you.
            </h3>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 font-com">
              <input
                type="text"
                name="inquiry_name"
                placeholder="Your Name"
                required
                className="w-full p-3 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                name="inquiry_email"
                placeholder="Your Email"
                required
                className="w-full p-3 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="tel"
                name="inquiry_number"
                placeholder="Your Number"
                required
                className="w-full p-3 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <textarea
                name="inquiry_message"
                rows={5}
                placeholder="Your Message"
                required
                className="w-full p-3 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-auto bg-black text-white font-semibold px-6 py-3 rounded-md shadow-md hover:bg-gray-800 transition font-mozilla"
              >
                Submit
              </motion.button>
            </form>
          </div>
        </motion.div>

        <div className="w-full h-[400px] rounded-lg overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3574.107493792687!2d74.6594021!3d26.3877146!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396be19e78f133c1%3A0xa1931aca219a14e1!2sPadmini%20Heritage%20Resort!5e0!3m2!1sen!2sin!4v1755323979137!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Padmini Heritage Resort Location"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
