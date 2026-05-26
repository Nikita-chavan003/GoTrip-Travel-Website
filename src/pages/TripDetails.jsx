import { Link, useParams } from "react-router-dom";
import { useTravel } from "../context/TravelContext.jsx";

export default function TripDetails() {
  const { id } = useParams();
  const { packages, addToCart, toggleWishlist, wishlist } = useTravel();
  const pkg = packages.find((item) => item.id === Number(id));

  if (!pkg) {
    return <section className="section page centered"><h1>Package not found</h1><Link className="btn primary" to="/packages">Browse Packages</Link></section>;
  }

  const saved = wishlist.some((item) => item.id === pkg.id);

  return (
    <section className="page section details-page">
      <div className="details-hero">
        <div className="gallery">
          <img className="gallery-main" src={pkg.gallery[0]} alt={pkg.title} />
          <div className="gallery-side">{pkg.gallery.slice(1).map((image) => <img src={image} alt={`${pkg.destination} gallery`} key={image} />)}</div>
        </div>
        <div className="details-panel glass">
          <p className="eyebrow">{pkg.destination}</p>
          <h1>{pkg.title}</h1>
          <p>{pkg.description}</p>
          <div className="detail-stats"><span>Rating {pkg.rating} ({pkg.reviews})</span><span>{pkg.duration}</span><strong>from ${pkg.price}</strong></div>
          <p className="muted">Best for: {pkg.bestFor}</p>
          <div className="card-actions">
            <button className="btn primary" onClick={() => addToCart(pkg)}>Add to Cart</button>
            <Link className="btn accent" to={`/booking/${pkg.id}`}>Book Now</Link>
            <button className={saved ? "btn secondary active-save" : "btn secondary"} onClick={() => toggleWishlist(pkg)}>{saved ? "Saved" : "Wishlist"}</button>
          </div>
        </div>
      </div>
      <div className="details-grid">
        <article className="content-panel">
          <h2>Tour itinerary</h2>
          <ol className="itinerary">{pkg.itinerary.map((day, index) => <li key={day}><span>Day {index + 1}</span><p>{day}</p></li>)}</ol>
        </article>
        <article className="content-panel">
          <h2>Hotel information</h2>
          <p>{pkg.hotel}</p>
          <h3>Highlights</h3>
          <ul className="check-list">{pkg.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
          <h3>Included</h3>
          <ul className="check-list">{pkg.includes.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
        <article className="content-panel wide-panel">
          <h2>Reviews</h2>
          <div className="review-list">{pkg.reviewsList.map((review) => <p className="review glass" key={review}>Rated: {review}</p>)}</div>
        </article>
      </div>
    </section>
  );
}
