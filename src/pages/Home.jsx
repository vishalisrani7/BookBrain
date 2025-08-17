
import { useState, useEffect, useRef } from "react"; 
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import emailjs from "@emailjs/browser"; 

import productData from "../productdata";

function getRandomProducts(data, count) {
  const shuffled = [...data].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

const items = [
  { id: 1, title: "Plastic Moulds", count: 36, image: "/plastic.png" },
  { id: 2, title: "Chemical hardener", count: 1, image: "/Chemical.png" },
  { id: 3, title: "Oxide Colours", count: 1, image: "/oxide.jpg" },
  { id: 4, title: "Machineries", count: 15, image: "/fourth.png" },
  { id: 5, title: "Tiles", count: 36, image: "/OT - 131.png" },
  { id: 6, title: "Concrete Mixing Machine", count: 1, image: "/third.png" },
];

const slides = [
  {
    id: 1,
    title: "Material Handling Trolley",
    desc: "Stainless Steel Material Handling Trolley, Load Capacity: 350 Kg",
    image: "/first.png",
  },
  {
    id: 2,
    title: "Hydraulic 4 Piller Press Machine",
    desc: "Robust hydraulic press with 4-pillar design for precision and power.",
    image: "/second.png ",
  },
  {
    id: 3,
    title: "Concrete Mixer",
    desc: "Electric Manual Stand Type Cement Concrete Mixer",
    image: "/third.png",
  },
  {
    id: 4,
    title: "Mixing Machine",
    desc: " Mild Steel MS Color Mixture Machine",
    image: "/fourth.png",
  },
];

const AnimatedBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-purple-100 to-purple-200"></div>

      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "url('/wave.jpg')",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      ></div>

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
  );
};
const Modal = ({ product, onClose }) => {
  const formRef = useRef();

  if (!product) return null; 

  const sendEmail = (e) => {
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
          alert("Inquiry sent successfully!");
          onClose();
        },
        (error) => {
          alert("Failed to send inquiry: " + error.text);
        }
      );
  };

  const descriptionLines = product.description
    ? product.description.split(", ")
    : Object.entries(product)
      .filter(
        ([key]) =>
          !["product", "code", "image", "img", "name"].includes(key)
      )
      .map(
        ([key, value]) =>
          `${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}`
      );

  return (
    <AnimatePresence>
      <motion.div
        key={product.id || product.code || product.name}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{
            y: 0,
            opacity: 1,
            transition: { type: "spring", stiffness: 300, damping: 30 },
          }}
          exit={{ y: 50, opacity: 0 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="grid md:grid-cols-2">
            <div className="p-8 order-2 md:order-1">
              <h2 className="text-3xl font-bold mb-2 text-gray-800 font-phil">
                {product.product || product.name}
              </h2>

              {descriptionLines.length > 0 && (
                <ul className="list-disc pl-5 text-gray-500 mb-6 space-y-1 font-pac">
                  {descriptionLines.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              )}

              <form ref={formRef} onSubmit={sendEmail} className="space-y-4 font-pac">
                <h3 className="text-xl font-semibold mb-4 text-gray-700">Inquiry Form</h3>

                <input type="hidden" name="product_name" value={product.product || product.name} />

                <input
                  type="text"
                  name="inquiry_name"
                  placeholder="Enter your full name"
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                  type="email"
                  name="inquiry_email"
                  placeholder="Enter your email address"
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                  type="tel"
                  name="inquiry_number"
                  placeholder="Enter your contact number"
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <textarea
                  name="inquiry_message"
                  rows="4"
                  placeholder="Write your message here"
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition duration-200"
                >
                  Send Inquiry
                </button>
              </form>


            </div>

            <div className="flex items-center justify-center p-8 bg-blue-600 order-1 md:order-2">
              <img
                src={product.img || product.image || "/placeholder.png"}
                alt={product.product || product.name}
                className="max-h-[400px] w-auto rounded-lg shadow-lg object-contain"
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};


const TrendingProducts = ({ onProductClick }) => {
  const [activeTab, setActiveTab] = useState("top-selling");
  const [topSellingProducts, setTopSellingProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    setTopSellingProducts(getRandomProducts(productData, 5));
    setFeaturedProducts(getRandomProducts(productData, 5));
  }, []);

  const productsToShow =
    activeTab === "top-selling" ? topSellingProducts : featuredProducts;

  return (
    <motion.section
      className="relative py-16 sm:py-24 font-sans bg-gray-100 overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <AnimatedBackground /> 

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-4xl sm:text-4xl font-bold text-center text-gray-800 mb-12 font-mozilla">
          Trending Products
        </h2>

        <div className="flex justify-center gap-4 mb-12">
          {["top-selling", "featured"].map((tab) => (
            <motion.button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-6 py-2.5 rounded-full text-xl font-lob font-semibold transition-all duration-300 ${activeTab === tab
                  ? "text-white"
                  : "text-gray-600 hover:text-gray-900"
                }`}
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
            >
              {activeTab === tab && (
                <motion.div
                  layoutId="trending-active-pill"
                  className="absolute inset-0 bg-blue-600 rounded-full shadow-lg"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
              <span className="relative z-10">
                {tab === "top-selling" ? "Top Selling" : "Featured"}
              </span>
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {productsToShow.map((product, index) => (
              <motion.div
                key={product.id || product.code}
                className="group flex flex-col bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
                onClick={() => onProductClick(product)}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  ease: "easeOut",
                  delay: index * 0.1,
                }}
              >
                <div className="w-full h-48 bg-gray-200 flex items-center justify-center overflow-hidden">
                  <img
                    src={product.image || product.img || `/${product.code}.png`}
                    alt={product.product}
                    className="w-full h-full object-contain p-4 transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="p-4 flex flex-col flex-grow text-center">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 flex-grow font-pac">
                    {product.product || product.name}
                  </h3>
                  <p className="text-sm text-blue-600 font-medium">
                    View Details
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  );
};

const SectionTwo = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.8 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100, damping: 12 } },
  };

  const handleClick = (itemTitle) => {
    let tab = "moulds";
    switch (itemTitle) {
      case "Plastic Moulds":
      case "Tiles":
        tab = "moulds";
        break;
      case "Chemical hardener":
        tab = "hardeners";
        break;
      case "Oxide Colours":
        tab = "colours";
        break;
      case "Machineries":
      case "Concrete Mixing Machine":
        tab = "machineries";
        break;
    }
    navigate(`/products?tab=${tab}`);
  };

  return (
    <motion.section
      className="relative py-20 bg-[#0f172a] text-white overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.3 }}
      variants={containerVariants}
    >
      <h2 className="text-4xl md:text-5xl font-extrabold mb-16 text-center relative z-10">
        Our Core Products
      </h2>

      <motion.div
        className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto px-4"
        variants={containerVariants}
      >
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            variants={itemVariants}
            whileHover={{
              y: -12,
              scale: 1.05,
              boxShadow: "0px 20px 40px rgba(139, 92, 247, 0.3)",
              transition: { type: "spring", stiffness: 300 },
            }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleClick(item.title)}
            className="relative w-full sm:w-[45%] md:w-[30%] lg:w-[22%] p-6 text-center cursor-pointer overflow-hidden
                       bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg"
          >
            <motion.div
              className="absolute top-0 left-[-150%] w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
              variants={{
                initial: { x: "-150%" },
                hover: { x: "150%", transition: { duration: 0.7 } },
              }}
              initial="initial"
              whileHover="hover"
            />

            <motion.img
              src={item.image}
              alt={item.title}
              className="w-full max-w-[180px] h-auto mb-4 object-contain mx-auto drop-shadow-lg"
            />
            <h3 className="text-2xl font-semibold text-white font-phil">{item.title}</h3>
            
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};


const Home = () => {
  const [current, setCurrent] = useState(0);

  const [selectedProduct, setSelectedProduct] = useState(null);

  const nextSlide = () =>
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  const handleProductClick = (product) => {
    const modalProductData = {
      name: product.product,
      img: product.image || `/${product.code}.png`,
      description: Object.entries(product)
        .filter(([key]) => key !== 'product' && key !== 'code' && key !== 'image')
        .map(([key, value]) => `${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}`)
        .join(' | ')
    };
    setSelectedProduct(modalProductData);
  };

  return (
    <div>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pb-22">
 
        <AnimatedBackground />

        <div className="container mx-auto px-6 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={slides[current].id}
              className={`flex flex-col md:flex-row items-center gap-10 ${current % 2 !== 0 ? "md:flex-row-reverse" : ""
                }`}
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 5 }}
              transition={{
                duration: 0.8,
                ease: "easeInOut",
                type: "spring",
                stiffness: 120,
              }}
            >
              <motion.img
                src={slides[current].image}
                alt={slides[current].title}
                className="w-[400px] md:w-[600px] mx-auto md:mx-0 object-contain drop-shadow-2xl"
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  ease: "easeInOut",
                }}
              />

              <div className="md:w-1/2 text-center md:text-center font-mozilla">
                <h2 className="text-3xl md:text-3xl font-extrabold text-gray-900 mb-2 font-doto">
                  Book Brain
                </h2>
                <h2 className="text-3xl md:text-6xl font-extrabold text-gray-900 mt-4">
                  {slides[current].title}
                </h2>
                <p className="mt-4 text-gray-600 text-lg">
                  {slides[current].desc}
                </p>
                <div className="mt-6 flex justify-center md:justify-center gap-4">
                  <a
                    href="/contact"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full font-medium shadow hover:scale-105 transition cursor-none"
                  >
                    Order Now
                  </a>
                  
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.button
          onClick={prevSlide}
          whileTap={{ scale: 0.8 }}
          whileHover={{ scale: 1.1, backgroundColor: "#3B82F6" }}
          className="absolute left-5 top-1/2 -translate-y-1/2 bg-black/80 p-3 rounded-full shadow z-10 cursor-none"
        >
          <FiChevronLeft size={24} />
        </motion.button>

        <motion.button
          onClick={nextSlide}
          whileTap={{ scale: 0.8 }}
          whileHover={{ scale: 1.1, backgroundColor: "#3B82F6" }}
          className="absolute right-5 top-1/2 -translate-y-1/2 bg-black/80 p-3 rounded-full shadow z-10 cursor-none"
        >
          <FiChevronRight size={24} />
        </motion.button>
      </section>

      <section>
        <SectionTwo />
      </section>

      <section>
        <TrendingProducts onProductClick={handleProductClick} />
      </section>

      <Modal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
};

export default Home;