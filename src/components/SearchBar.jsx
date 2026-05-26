export default function SearchBar({ value, onChange, onSubmit }) {
  return (
    <form className="search-bar glass" onSubmit={onSubmit}>
      <span className="search-icon">Go</span>
      <input type="search" placeholder="Search destinations, packages, or experiences" value={value} onChange={(event) => onChange(event.target.value)} />
      <button type="submit">Search</button>
    </form>
  );
}
