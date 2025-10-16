function FilterPanel({ onFilterChange, filters }) {
    const categories = [
        'ทั้งหมด',
        'อาหารไทย',
        'อาหารญี่ปุ่น',
        'อาหารอิตาเลียน',
        'อาหารจีน',
        'ฟาสต์ฟู้ด'
    ];

    const handleCategoryChange = (category) => {
        onFilterChange({
            category: category === 'ทั้งหมด' ? '' : category
        });
    };

    // ✅ TODO 1: เพิ่มฟังก์ชัน handleRatingChange
    const handleRatingChange = (minRating) => {
        onFilterChange({
            minRating: minRating || ''
        });
    };

    // ✅ TODO 2: เพิ่มฟังก์ชัน handlePriceChange
    const handlePriceChange = (priceRange) => {
        onFilterChange({
            priceRange: priceRange || ''
        });
    };

    return (
        <div className="filter-panel" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <div className="filter-group">
                <label>หมวดหมู่:&nbsp;</label>
                <select
                    value={filters.category || 'ทั้งหมด'}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                >
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>

            {/* ✅ TODO 3: filter สำหรับ minRating */}
            <div className="filter-group">
                <label>คะแนนขั้นต่ำ:&nbsp;</label>
                <select
                    value={filters.minRating || ''}
                    onChange={(e) => handleRatingChange(e.target.value)}
                >
                    <option value="">ทั้งหมด</option>
                    <option value="4">4 ดาวขึ้นไป ⭐⭐⭐⭐</option>
                    <option value="3">3 ดาวขึ้นไป ⭐⭐⭐</option>
                    <option value="2">2 ดาวขึ้นไป ⭐⭐</option>
                    <option value="1">1 ดาวขึ้นไป ⭐</option>
                </select>
            </div>

            {/* ✅ TODO 4: filter สำหรับ priceRange */}
            <div className="filter-group">
                <label>ช่วงราคา:&nbsp;</label>
                <select
                    value={filters.priceRange || ''}
                    onChange={(e) => handlePriceChange(e.target.value)}
                >
                    <option value="">ทั้งหมด</option>
                    <option value="1">฿ (ไม่เกิน 100)</option>
                    <option value="2">฿฿ (100-300)</option>
                    <option value="3">฿฿฿ (มากกว่า 300)</option>
                </select>
            </div>
            <div className="filter-group">
                <label>เรียงตาม:</label>
                <select
                    value={filters.sortBy || ''}
                    onChange={(e) => onFilterChange({ sortBy: e.target.value })}
                >
                    <option value="">ค่าเริ่มต้น</option>
                    <option value="rating_desc">คะแนนสูง → ต่ำ</option>
                    <option value="rating_asc">คะแนนต่ำ → สูง</option>
                    <option value="reviews_desc">รีวิวมาก → น้อย</option>
                    <option value="reviews_asc">รีวิว → มาก</option>
                    <option value="newest">ร้านใหม่ล่าสุด</option>
                    <option value="name_asc">ชื่อ A→Z</option>
                </select>
            </div>
        </div>
    );
}

export default FilterPanel;