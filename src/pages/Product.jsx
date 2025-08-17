import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from "@emailjs/browser"; 
import productData from "../productdata";
import { useLocation } from "react-router-dom";
const productCategories = {
  moulds: {
    title: 'Moulds',
    products: productData.map((item, index) => ({
      id: `m-${index + 1}`,
      name: item.product,
      img: `/${item.code}.png`,
      description: Object.entries(item)
        .filter(([key]) => key !== 'product' && key !== 'code')
        .map(([key, value]) => `${key}: ${value}`)
        .join(', ')
    }))
  },
  machineries: {
    title: 'Machineries',
    products: [
      { id: 'mach-1', name: 'Material Shifting Trolley', img: `/first.png`, description: 'CAPACITY 300 BRICKS / 750 K.G | SIZE 2.5 FT X 4 FT, SKU: Model OT-1115, Category: Machineries' },
      { id: 'mach-2', name: 'VIBRATOR TABLE', img: `/second.png`, description: 'MOTOR 2 HP | SIZE 2.5 FT X 10 FT, SKU: Model OT-1110, Category: Machineries' },
      { id: 'mach-3', name: 'Concrete Mixer', img: `/third.png`, description: 'Concrete Mixer' },
      { id: 'mach-4', name: 'Concrete Mixing', img: `/fourth.png`, description: 'MOTOR 3 HP | SIZE 39,  SKU: Model OT-1111, Category: Machineries' },
    ]
  },
  hardeners: {
    title: 'Chemical Hardeners',
    products: [
      { id: 'h-1', name: 'Cheminal Hardener', img: `/Chemical.png`, description: 'A chemical that dries paver blocks in just 2 hours.' },
      { id: 'h-2', name: 'CHemical Shinner', img: `/Shinner.png`, description: 'A powder that increases block strength by 3 times.' },
    ]
  },
  colours: {
    title: 'Oxide Colours',
    products: [
      { id: 'c-1', name: 'German Red Oxide', img: `/oxide.jpg`, description: 'Premium quality vibrant color that does not fade for years.' },
    ]
  }
};

const tabAnimations = {
  moulds: { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 } },
  machineries: { initial: { opacity: 0, scale: 0.8 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.8 } },
  hardeners: { initial: { opacity: 0, x: -50 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: 50 } },
  colours: { initial: { filter: 'blur(10px)', opacity: 0 }, animate: { filter: 'blur(0px)', opacity: 1 }, exit: { filter: 'blur(10px)', opacity: 0 } }
};

const TABS = Object.keys(productCategories);

const ProductCard = ({ product, onClick, isSquare }) => (
  <motion.div
    layout
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.8 }}
    transition={{ type: 'spring', stiffness: 200, damping: 25 }}
    whileHover={{ scale: 1.05, y: -8 }}
    className="relative group cursor-pointer overflow-hidden rounded-2xl bg-gray-900 shadow-lg"
    onClick={() => onClick(product)}
  >
    <img
      src={product.img}
      alt={product.name}
      className={`w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110
    ${isSquare ? "h-64" : "h-56"}`}
    />
    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
      <h3 className="text-white text-xl font-semibold tracking-wide text-center font-mozilla">{product.name}</h3>
    </div>
    <div className="absolute inset-0 bg-blue-600/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <span className="text-white text-xl font-bold tracking-widest font-mozilla ">VIEW DETAILS</span>
    </div>
  </motion.div>
);

const Modal = ({ product, onClose }) => {
  const formRef = useRef();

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

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } }}
            exit={{ y: 50, opacity: 0 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-2">
              <div className="p-8 order-2 md:order-1">
                <h2 className="text-3xl font-bold mb-2 text-gray-800 font-phil">{product.name}</h2>

                {product.id.startsWith("m-") ? (
                  <ul className="list-disc pl-5 text-gray-500 mb-6 space-y-1 font-pac">
                    {product.description.split(", ").map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-500 mb-6">{product.description}</p>
                )}

<form ref={formRef} onSubmit={sendEmail} className="space-y-4 font-pac">
  <h3 className="text-xl font-semibold mb-4 text-gray-700">Inquiry Form</h3>

  <input type="hidden" name="product_name" value={product.name} />

  <div className="relative">
    <input
      type="text"
      name="inquiry_name"
      className="peer w-full p-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 
                 focus:outline-none focus:ring-2 focus:ring-blue-500"
      placeholder="Your Name"
      required
    />
  </div>

  <div className="relative">
    <input
      type="email"
      name="inquiry_email"
      className="peer w-full p-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 
                 focus:outline-none focus:ring-2 focus:ring-blue-500"
      placeholder="Your Email"
      required
    />
  </div>

  <div className="relative">
    <input
      type="tel"
      name="inquiry_number"
      className="peer w-full p-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 
                 focus:outline-none focus:ring-2 focus:ring-blue-500"
      placeholder="Your Number"
      required
    />
  </div>

  <div className="relative">
    <textarea
      name="inquiry_message"
      rows="4"
      className="peer w-full p-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 
                 focus:outline-none focus:ring-2 focus:ring-blue-500"
      placeholder="Your Message"
      required
    ></textarea>
  </div>

  <button
    type="submit"
    className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 
               transition duration-200"
  >
    Send Inquiry
  </button>
</form>

              </div>

              <div className="flex items-center justify-center p-8 bg-blue-600 order-1 md:order-2">
                <img src={product.img} alt={product.name} className="max-h-[400px] w-auto rounded-lg shadow-lg object-contain" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function ProductShowcase() {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const currentCategory = productCategories[activeTab];
  const currentAnimation = tabAnimations[activeTab];

    useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tabParam = params.get("tab");
    if (tabParam && TABS.includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [location.search]);

  useEffect(() => {
    document.title = `${currentCategory.title} - BookBrain`;
  }, [activeTab]);

  return (
    <div className="relative min-h-screen font-sans antialiased">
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

      <div className="relative z-10">
        <header className="py-8 text-center bg-white/70 backdrop-blur-md shadow-sm">
          <h1 className="text-5xl md:text-6xl font-black text-gray-800 bg-gradient-to-r from-blue-600 to-indigo-400 bg-clip-text text-transparent font-mozilla">
            Product Showcase
          </h1>
        </header>

        <nav className="flex justify-center items-center p-4 bg-white/70 backdrop-blur-md sticky top-0 z-20 shadow-md">
          <div className="flex space-x-2 md:space-x-4 bg-gray-200/80 p-2 rounded-xl">
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative py-2 px-4 md:px-6 text-sm md:text-lg font-semibold font-pac rounded-lg transition-colors ${
                  activeTab === tab ? "text-white" : "text-gray-600 hover:bg-gray-300"
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="active-tab-indicator"
                    className="absolute inset-0 bg-blue-600 rounded-lg z-0"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10 capitalize">{productCategories[tab].title}</span>
              </button>
            ))}
          </div>
        </nav>

        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={currentAnimation}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <div
                className={`grid gap-8 ${
                  currentCategory.products.length <= 2
                    ? "grid-cols-1 sm:grid-cols-2"
                    : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
                }`}
              >
                {currentCategory.products.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isSquare={currentCategory.products.length <= 4}
                    onClick={setSelectedProduct}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </main>

        <Modal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      </div>
    </div>
  );
}
