import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { packages } from "../data/packages.js";

const TravelContext = createContext(null);

export function TravelProvider({ children }) {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("gotrip-cart") || "[]"));
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem("gotrip-wishlist") || "[]"));
  const [theme, setTheme] = useState(() => localStorage.getItem("gotrip-theme") || "light");
  const [toast, setToast] = useState("");

  useEffect(() => localStorage.setItem("gotrip-cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("gotrip-wishlist", JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("gotrip-theme", theme);
  }, [theme]);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => setToast(""), 2400);
  };

  const addToCart = (pkg) => {
    setCart((items) => {
      const existing = items.find((item) => item.id === pkg.id);
      return existing
        ? items.map((item) => (item.id === pkg.id ? { ...item, quantity: item.quantity + 1 } : item))
        : [...items, { ...pkg, quantity: 1 }];
    });
    showToast(`${pkg.destination} added to cart`);
  };

  const removeFromCart = (id) => {
    setCart((items) => items.filter((item) => item.id !== id));
    showToast("Package removed from cart");
  };

  const updateQuantity = (id, change) => {
    setCart((items) => items.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, item.quantity + change) } : item)));
  };

  const toggleWishlist = (pkg) => {
    setWishlist((items) => {
      const exists = items.some((item) => item.id === pkg.id);
      showToast(exists ? "Removed from wishlist" : "Saved to wishlist");
      return exists ? items.filter((item) => item.id !== pkg.id) : [...items, pkg];
    });
  };

  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  return (
    <TravelContext.Provider value={{ packages, cart, wishlist, theme, toast, cartTotal, cartCount, setTheme, addToCart, removeFromCart, updateQuantity, toggleWishlist }}>
      {children}
    </TravelContext.Provider>
  );
}

export function useTravel() {
  return useContext(TravelContext);
}
