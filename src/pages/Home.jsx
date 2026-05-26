import { Link } from "react-router-dom";
import HeroSection from "../components/HeroSection.jsx";
import PackageList from "../components/PackageList.jsx";
import Testimonials from "../components/Testimonials.jsx";
import { faqs } from "../data/packages.js";
import { useTravel } from "../context/TravelContext.jsx";

export default function Home() {
  const { packages } = useTravel();
  const featured = packages.slice(0, 3);
  const popular = packages.filter((pkg) => pkg.rating >= 4.7).slice(0, 3);

  return (
    <>
      <HeroSection />
      <section className="section">
        <div className="section-heading"><p className="eyebrow">Editor picks</p><h2>Places we would actually recommend to a friend</h2></div>
        <div className="destination-grid">
          {featured.map((pkg) => (
            <Link to={`/packages/${pkg.id}`} className="destination-tile" key={pkg.id}>
              <img src={pkg.image} alt={pkg.destination} />
              <div><span>{pkg.availableMonths}</span><h3>{pkg.destination}</h3></div>
            </Link>
          ))}
        </div>
      </section>
      <section className="section planning-strip">
        <div>
          <p className="eyebrow">How it feels</p>
          <h2>Less guessing, more choosing.</h2>
        </div>
        <div className="planning-points">
          <article><strong>01</strong><span>Shortlist a destination.</span></article>
          <article><strong>02</strong><span>Check the route, hotel, and inclusions.</span></article>
          <article><strong>03</strong><span>Send a booking request when the plan feels right.</span></article>
        </div>
      </section>
      <section className="section alt-band">
        <div className="section-heading with-action">
          <div><p className="eyebrow">Popular packages</p><h2>Trips with the strongest word of mouth</h2></div>
          <Link className="btn secondary" to="/packages">View All</Link>
        </div>
        <PackageList packages={popular} />
      </section>
      <Testimonials />
      <section className="section faq-section">
        <div className="section-heading"><p className="eyebrow">FAQ</p><h2>Before you send a request</h2></div>
        <div className="faq-list">
          {faqs.map((item) => (
            <details className="faq-item glass" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
