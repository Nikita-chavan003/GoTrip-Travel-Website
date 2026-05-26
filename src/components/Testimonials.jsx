import { testimonials } from "../data/packages.js";

export default function Testimonials() {
  return (
    <section className="section">
      <div className="section-heading">
        <p className="eyebrow">Traveler stories</p>
        <h2>Trusted by modern explorers</h2>
      </div>
      <div className="testimonial-grid">
        {testimonials.map((item) => (
          <article className="testimonial glass" key={item.name}>
            <p>"{item.quote}"</p>
            <strong>{item.name}</strong>
            <span>{item.place}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
