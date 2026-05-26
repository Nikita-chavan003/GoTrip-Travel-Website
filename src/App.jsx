import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Toast from "./components/Toast.jsx";
import Home from "./pages/Home.jsx";
import Packages from "./pages/Packages.jsx";
import TripDetails from "./pages/TripDetails.jsx";
import CartPage from "./pages/CartPage.jsx";
import BookingPage from "./pages/BookingPage.jsx";
import WishlistPage from "./pages/WishlistPage.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="app-loader">
        <div className="loader-plane">tG</div>
        <p>Loading trips</p>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/packages/:id" element={<TripDetails />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/booking/:id?" element={<BookingPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Toast />
    </div>
  );
}
