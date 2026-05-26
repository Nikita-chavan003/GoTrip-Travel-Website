import { Link } from "react-router-dom";

export default function NotFound() {
  return <section className="section page centered"><h1>Page not found</h1><p className="muted">This route is not part of GoTrip.</p><Link className="btn primary" to="/">Go Home</Link></section>;
}
