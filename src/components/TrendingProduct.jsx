import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import productData from "../productdata";

function getRandomProducts(data, count) {
  const shuffled = [...data].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

const TrendingProducts = () => {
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
      className="relative py-16 sm:py-24 font-sans overflow-hidden bg-gray-50"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-8">
          Trending Products
        </h2>

        <div className="flex justify-center gap-6 mb-10">
          {["top-selling", "featured"].map((tab) => (
            <motion.button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full text-lg font-semibold transition-colors ${
                activeTab === tab
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
            >
              {tab === "top-selling" ? "Top Selling" : "Featured"}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {productsToShow.map((product, index) => (
              <motion.div
                key={product.code}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  ease: [0.25, 0.1, 0.25, 1],
                  delay: index * 0.08,
                }}
                className="flex flex-col items-center text-center group cursor-pointer"
              >
                <div className="relative w-full aspect-square bg-white border border-gray-200 rounded-xl overflow-hidden">
                  <img
                    src={product.image || `/${product.code}.png`}
                    alt={product.product}
                    className="w-full h-full object-contain p-4"
                  />
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-blue-600/80 to-blue-600/50 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition"
                  >
                    <h3 className="text-xl font-bold text-white">{product.product}</h3>
                  </motion.div>
                </div>

                <motion.a
                  href="#"
                  className="relative w-4/5 mt-4 px-6 py-2.5 rounded-lg border-2 border-amber-700 text-amber-700 font-semibold overflow-hidden"
                  initial="rest"
                  whileHover="hover"
                  animate="rest"
                >
                  <motion.div
                    className="absolute inset-0 bg-amber-700"
                    variants={{
                      rest: { x: "-100%" },
                      hover: { x: "0%", transition: { duration: 0.3 } },
                    }}
                  />
                  <span className="relative z-10">Read More</span>
                </motion.a>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  );
};

export default TrendingProducts;
