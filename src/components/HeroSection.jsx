import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SearchBar from "./SearchBar.jsx";

export default function HeroSection() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const handleSubmit = (event) => {
    event.preventDefault();
    navigate(`/packages?search=${encodeURIComponent(query)}`);
  };

  return (
    <section className="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="eyebrow">Plan ur next vacstion easily</p>
        <h1>GoTrip</h1>
        <p className="hero-copy">Book affordable trips and enjoy ur holidays with family and friends</p>
        <SearchBar value={query} onChange={setQuery} onSubmit={handleSubmit} />
        <div className="hero-notes">
          <span>6 curated routes</span>
          <span>Transparent inclusions</span>
          <span>Saved trips stay on this device</span>
        </div>
      </div>
    </section>
  );
}
