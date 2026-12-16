export default function SearchBar({ value, onChange }) {
  return (
    <div>
      <label htmlFor="search" className="sr-only">Search books</label>
      <input
        id="search"
        className="search-input"
        placeholder="Search by title or author..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}