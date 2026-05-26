import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <Link to="/" className="brand footer-brand"><span className="brand-mark">G</span><span>GoTrip</span></Link>
        <p>Built using React js, html, css and javascript</p>
        <p>Created by Nikita Chavan</p>
      </div>
      <div className="footer-links">
        <Link to="/packages">Packages</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/wishlist">Wishlist</Link>
      </div>
      <div className="socials" aria-label="Social media links">
        <a href="https://facebook.com" aria-label="Facebook">f</a>
        <a href="https://instagram.com" aria-label="Instagram">ig</a>
        <a href="https://x.com" aria-label="X">x</a>
      </div>
    </footer>
  );
}
