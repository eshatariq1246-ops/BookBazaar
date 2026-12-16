export default function FilterPanel({ filters, onChange }) {
  function handleChange(e) {
    onChange({ ...filters, [e.target.name]: e.target.value });
  }

  function clearAll() {
    onChange({ subject: '', condition: '', minPrice: '', maxPrice: '', sort: 'newest' });
  }

  return (
    <div className="filter-panel">
      <div>
        <label htmlFor="subject">Subject</label>
        <input id="subject" name="subject" value={filters.subject} onChange={handleChange} />
      </div>

      <div>
        <label htmlFor="condition">Condition</label>
        <select id="condition" name="condition" value={filters.condition} onChange={handleChange}>
          <option value="">All</option>
          <option value="new">New</option>
          <option value="good">Good</option>
          <option value="fair">Fair</option>
        </select>
      </div>

      <div>
        <label htmlFor="minPrice">Min price</label>
        <input id="minPrice" name="minPrice" type="number" value={filters.minPrice} onChange={handleChange} />
      </div>

      <div>
        <label htmlFor="maxPrice">Max price</label>
        <input id="maxPrice" name="maxPrice" type="number" value={filters.maxPrice} onChange={handleChange} />
      </div>

      <div>
        <label htmlFor="sort">Sort by</label>
        <select id="sort" name="sort" value={filters.sort} onChange={handleChange}>
          <option value="newest">Newest</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
        </select>
      </div>

      <button className="btn btn-light" type="button" onClick={clearAll}>
        Clear filters
      </button>
    </div>
  );
}