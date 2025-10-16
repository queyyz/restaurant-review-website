// frontend/src/components/SearchBar.jsx
export default function SearchBar({ value = '', onChange, onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch?.(value); // ไม่จำเป็นต้องมี แต่เผื่ออยากให้กดปุ่มแล้วค้นหาทันที
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-input-wrapper">
        <input
          type="text"
          placeholder="ค้นหาร้านอาหาร..."
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          className="search-input"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange?.('')}
            className="clear-button"
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>
      <button type="submit" className="search-button">🔍 ค้นหา</button>
    </form>
  );
}