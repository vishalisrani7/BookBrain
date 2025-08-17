import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Navbar from "./components/Navbar";
import CustomCursor from "./components/CustomCursor";
import Footer from "./components/Footer";
import ContactPage from "./pages/Contact";
import Product from "./pages/Product";
import Page from "./components/Page"; 

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0B0C10] text-white">
        <CustomCursor />
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <Page title="Home">
                <Home />
              </Page>
            }
          />
          <Route
            path="/about"
            element={
              <Page title="About Us">
                <About />
              </Page>
            }
          />
          <Route
            path="/contact"
            element={
              <Page title="Contact">
                <ContactPage />
              </Page>
            }
          />
          <Route
            path="/products"
            element={
              <Page title="Products">
                <Product />
              </Page>
            }
          />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}
