import React from "react";
import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.8, ease: "easeOut" },
  },
});

const fadeLeft = (delay = 0) => ({
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { delay, duration: 0.8, ease: "easeOut" },
  },
});

const fadeRight = (delay = 0) => ({
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { delay, duration: 0.8, ease: "easeOut" },
  },
});

export default function AboutUs() {
  return (
    <div className="relative bg-gray-100 overflow-hidden">
    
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

        <motion.div
          className="absolute top-20 left-10 w-6 h-6 bg-blue-400 rounded-full opacity-70"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        ></motion.div>
        <motion.div
          className="absolute bottom-24 right-16 w-4 h-4 bg-purple-400 rounded-full opacity-70"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        ></motion.div>
      </div>

      <div className="relative z-10">
    
        <section className="text-center py-16">
          <motion.h1
            variants={fadeUp(0)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="text-4xl font-bold font-mozilla text-gray-800"
          >
            About Us
          </motion.h1>
          <motion.p
            variants={fadeUp(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="text-xl text-gray-500 mt-2 font-lib"
          >
            Home {'>'} About Us
          </motion.p>
        </section>

        <section className="container mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center gap-10">
          <motion.img
            src="/fourth.png"
            alt="Machine"
            className="w-full lg:w-1/2 rounded-lg"
            variants={fadeLeft(0)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
          />
          <motion.div
            className="lg:w-1/2"
            variants={fadeRight(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
          >
            <span className="text-xl bg-blue-800 px-3 py-1 rounded font-mozilla">ABOUT US</span>
            <h2 className="text-4xl font-bold mt-4 font-mozilla text-black">Best Product, Best Quality!</h2>
            <p className="text-gray-900 mt-6 text-lg">
              BOOKBRAIN PVT Ltd is the leading provider of the finest quality rubber moulds for pavers, floor tiles, curbstones, wall tiles, cover blocks, rubber moulds for compound walls and customized designs. We provide the complete solution for paver production with machinery, mould, chemicals, colours, technology, and implant training on paver ad precast production. Rubber moulds long life span and incomparable service is our trademark. We provide Trunkey solutions for businesses and entrepreneurs to establish successful paver factories. Customer trust us for our premium products and personalized solutions.
            </p>
            <button className="mt-6 px-6 py-3 bg-black text-white rounded hover:scale-105 hover:bg-blue-800 transition-transform text-lg font-mozilla">
              Shop Now
            </button>
          </motion.div>
        </section>

        <section className="container mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center gap-10">
          <motion.div
            className="lg:w-1/2"
            variants={fadeLeft(0)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
          >
            <h2 className="text-4xl font-bold mt-4 font-mozilla text-black">Best Product, Best Quality!</h2>
            <p className="text-gray-600 mt-4 text-lg">
              Plastic paver moulds | Pvc paver moulds | Vibrator table | Concrete mixer | Pan mixer | Hydrolic machines
            </p>
            <h1 className="text-blue-900 mt-6 text-2xl underline hover:text-blue-500">
             Interlock Tile Solutions
            </h1>
            <p className="text-gray-900 mt-3 text-lg">
              At Ajmer (Rajasthan), we have resourceful facilities that are highly beneficial for us to execute all business processes in a scheduled, systematic and quality- driven manner.
           </p>
           <h1 className="text-blue-900 mt-6 text-2xl underline hover:text-blue-500">
             Our Vision and Mission
            </h1>
            <p className="text-gray-900 mt-3 text-lg">
              Becoming the foremost preference of customers in the construction sector. Becoming the leading and largest supplier of aforesaid products. Becoming a financially successful and sustainable firm in all over India.
           </p>
            <button className="mt-6 px-6 py-3 bg-black text-white rounded hover:scale-105 hover:bg-blue-800 transition-transform text-lg font-mozilla">
              Shop Now
            </button>
          </motion.div>
          <motion.img
            src="/third.png"
            alt="Tiles"
            className="w-full lg:w-1/2 rounded-lg"
            variants={fadeRight(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
          />
        </section>

        <section className="py-16">
          <motion.div
            className="max-w-5xl mx-auto aspect-video"
            variants={fadeUp(0)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
          >
            <iframe
              className="w-full h-full rounded-lg shadow-lg"
              src="https://www.youtube.com/embed/JGfU5EMCpnw?si=dcfJp8wdPtXJuPod"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </motion.div>
        </section>

        <section className="container mx-auto px-6 lg:px-16 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Well - Packed Products",
              text: "At our firm, we always keep a stock of qualified and well-packed products ready to meet any of their urgent requirement within the shortest span of time",
            },
            {
              title: "Our Preparation",
              text: "Our preparation keeps us one step ahead from many of our competitors in the industry and, makes us a better choice for the customers in the respective marketplace",
            },
            {
              title: "Quality Control",
              text: "We abide by all vital regulations and policies that are set in the domain to develop products of finest standards. Also, we are involved in research and develop to improve the overall quality of our products.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition"
              variants={fadeUp(i * 0.2)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
            >
              <h4 className="font-bold text-3xl mb-3 text-black text-center font-lib">{item.title}</h4>
              <p className="text-gray-600 font-pac text-lg text-center">{item.text}</p>
            </motion.div>
          ))}
        </section>
      </div>
    </div>
  );
}
