// frontend/src/App.jsx
import { useEffect, useState } from "react";
import RestaurantList from "./components/RestaurantList";
import RestaurantDetail from "./components/RestaurantDetail";
import FilterPanel from "./components/FilterPanel";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
    const [selectedRestaurantId, setSelectedRestaurantId] = useState(null);

    // ฟิลเตอร์หลัก (ตัวจริงอยู่ที่ App)
    const [filters, setFilters] = useState({
        search: "",
        category: "",
        minRating: "",
        priceRange: "",
    });

    // เดบาวน์ช่องค้นหา
    const [searchInput, setSearchInput] = useState("");
    useEffect(() => {
        const t = setTimeout(() => {
            setFilters((prev) => ({ ...prev, search: searchInput.trim() }));
        }, 500);
        return () => clearTimeout(t);
    }, [searchInput]);

    const handleFilterChange = (partial) =>
        setFilters((prev) => ({ ...prev, ...partial }));

    return (
        <div className="app">
            <header className="app-header">
                <h1>🍜 Restaurant Review</h1>
                <p>ค้นหาและรีวิวร้านอาหารโปรดของคุณ</p>
            </header>

            <main className="app-main">
                {selectedRestaurantId ? (
                    <RestaurantDetail
                        restaurantId={selectedRestaurantId}
                        onBack={() => setSelectedRestaurantId(null)}
                    />
                ) : (
                    <>
                        {/* ✅ แถบค้นหา + ตัวกรอง ต้องอยู่ที่ App (ไม่อยู่ใน RestaurantList) */}
                        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 12 }}>
                            <SearchBar value={searchInput} onChange={setSearchInput} />
                            <FilterPanel filters={filters} onFilterChange={handleFilterChange} />
                        </div>

                        {/* ✅ ส่ง filters ลงไปให้ RestaurantList */}
                        <RestaurantList
                            filters={filters}
                            onSelectRestaurant={(id) => setSelectedRestaurantId(id)}
                        />
                    </>
                )}
            </main>

            <footer className="app-footer">
                <p>&copy; 2024 Restaurant Review App | สร้างด้วย React + Express</p>
            </footer>
        </div>
    );
}

export default App;