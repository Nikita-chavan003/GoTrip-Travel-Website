import PackageCard from "./PackageCard.jsx";

export default function PackageList({ packages }) {
  if (!packages.length) {
    return <div className="empty-state glass">No packages match your search. Try a wider filter.</div>;
  }
  return <div className="package-grid">{packages.map((pkg) => <PackageCard key={pkg.id} pkg={pkg} />)}</div>;
}
