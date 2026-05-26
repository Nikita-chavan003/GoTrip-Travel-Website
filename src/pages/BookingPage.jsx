import { Link, useParams } from "react-router-dom";
import BookingForm from "../components/BookingForm.jsx";
import { useTravel } from "../context/TravelContext.jsx";

export default function BookingPage() {
  const { id } = useParams();
  const { packages, cart, cartTotal } = useTravel();
  const pkg = packages.find((item) => item.id === Number(id));
  const baseAmount = pkg ? pkg.price : cartTotal;

  if (!pkg && !cart.length) {
    return <section className="section page centered"><h1>Choose a package before booking</h1><Link className="btn primary" to="/packages">Browse Packages</Link></section>;
  }

  return (
    <section className="section page booking-layout">
      <div className="booking-preview">
        <p className="eyebrow">Booking request</p>
        <h1>{pkg ? pkg.title : "Cart Checkout"}</h1>
        <p>{pkg ? pkg.description : `${cart.length} package selection ready for confirmation.`}</p>
        {pkg && <img src={pkg.image} alt={pkg.title} />}
      </div>
      <BookingForm packageItem={pkg} baseAmount={baseAmount} />
    </section>
  );
}
