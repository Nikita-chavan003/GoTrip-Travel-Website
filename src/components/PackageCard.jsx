import { Link } from "react-router-dom";
import { useTravel } from "../context/TravelContext.jsx";

export default function PackageCard({ pkg }) {
  const { addToCart, toggleWishlist, wishlist } = useTravel();
  const saved = wishlist.some((item) => item.id === pkg.id);

  return (
    <article className="package-card">
      <div className="card-image-wrap">
        <img src={pkg.image} alt={pkg.title} />
        <button className={saved ? "wish active" : "wish"} onClick={() => toggleWishlist(pkg)} aria-label="Toggle wishlist">Save</button>
        <span className="category-pill">{pkg.category}</span>
      </div>
      <div className="card-body">
        <div className="card-title-row">
          <h3>{pkg.title}</h3>
          <span className="rating">{pkg.rating} rating</span>
        </div>
        <p className="muted">{pkg.location}</p>
        <p>{pkg.tagline}</p>
        <div className="package-meta">
          <span>{pkg.duration}</span>
          <strong>from ${pkg.price}</strong>
        </div>
        <p className="card-note">{pkg.reviews} traveler reviews</p>
        <div className="card-actions">
          <Link className="btn secondary" to={`/packages/${pkg.id}`}>View Details</Link>
          <button className="btn primary" onClick={() => addToCart(pkg)}>Add to Cart</button>
        </div>
      </div>
    </article>
  );
}
