import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Hotels from "./pages/Hotels";
import Wishlist from "./pages/Wishlist";
import Contact from "./pages/Contact";
import HotelDetails from "./pages/HotelDetails";

function App() {
  return (
    <>

      <Navbar />

      <ToastContainer
        position="top-right"
        autoClose={2500}
        newestOnTop
        pauseOnHover
        theme="light"
      />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/hotels" element={<Hotels />} />

        <Route path="/hotel/:id" element={<HotelDetails />} />

        <Route path="/wishlist" element={<Wishlist />} />

        <Route path="/contact" element={<Contact />} />

      </Routes>

      <Footer />

    </>
  );
}

export default App;