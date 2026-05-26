import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PackageList from "../components/PackageList.jsx";
import SearchBar from "../components/SearchBar.jsx";
import { useTravel } from "../context/TravelContext.jsx";

export default function Packages() {
  const { packages } = useTravel();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get("search") || "");
  const [maxPrice, setMaxPrice] = useState(2200);
  const [minRating, setMinRating] = useState(4.4);

  const filteredPackages = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return packages.filter((pkg) => {
      const matchesSearch = [pkg.title, pkg.destination, pkg.location, pkg.category].join(" ").toLowerCase().includes(normalized);
      return matchesSearch && pkg.price <= maxPrice && pkg.rating >= minRating;
    });
  }, [packages, query, maxPrice, minRating]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setParams(query ? { search: query } : {});
  };

  return (
    <section className="page section">
      <div className="section-heading"><p className="eyebrow">All trips</p><h1>Find the route that matches your pace</h1></div>
      <SearchBar value={query} onChange={setQuery} onSubmit={handleSubmit} />
      <div className="filters glass">
        <label>Max price: <strong>${maxPrice}</strong><input type="range" min="700" max="2200" step="50" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} /></label>
        <label>Minimum rating: <strong>{minRating.toFixed(1)}</strong><input type="range" min="4.4" max="5" step="0.1" value={minRating} onChange={(event) => setMinRating(Number(event.target.value))} /></label>
      </div>
      <PackageList packages={filteredPackages} />
    </section>
  );
}
