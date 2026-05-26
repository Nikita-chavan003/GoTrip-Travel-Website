import { Link } from "react-router-dom";
import PackageList from "../components/PackageList.jsx";
import { useTravel } from "../context/TravelContext.jsx";

export default function WishlistPage() {
  const { wishlist } = useTravel();
  return (
    <section className="section page">
      <div className="section-heading"><p className="eyebrow">Wishlist</p><h1>Trips you saved for later</h1></div>
      {wishlist.length ? <PackageList packages={wishlist} /> : <div className="empty-state glass"><p>No saved packages yet.</p><Link className="btn primary" to="/packages">Find Favorites</Link></div>}
    </section>
  );
}
