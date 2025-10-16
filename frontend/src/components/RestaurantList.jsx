import { useEffect, useState } from 'react';
import RestaurantCard from './RestaurantCard';
import { getRestaurants } from '../services/api';

function RestaurantList({ filters, onSelectRestaurant }) {
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(false);
    const [err, setErr] = useState('');

    // ดึงข้อมูลใหม่เมื่อ filters ที่เกี่ยวกับการคิวรีเปลี่ยน (ยกเว้น sortBy)
    useEffect(() => {
        const controller = new AbortController();

        const load = async () => {
            setLoading(true);
            setErr('');
            try {
                const res = await getRestaurants(filters || {}, controller.signal);
                setRestaurants(res?.data || []);
            } catch (e) {
                if (e.name !== 'AbortError') setErr('ไม่สามารถโหลดข้อมูลได้ กรุณาลองใหม่อีกครั้ง');
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        };

        load();
        return () => controller.abort();
    }, [filters?.search, filters?.category, filters?.minRating, filters?.priceRange]);
    // หมายเหตุ: ไม่ต้องใส่ filters.sortBy ใน dependency เพราะเราจะ sort ที่ client ไม่ต้อง fetch ใหม่

    // ---- จัดเรียงผลลัพธ์ตาม filters.sortBy (client-side) ----
    const sorted = [...restaurants];
    switch (filters?.sortBy) {
        case 'rating_desc':
            sorted.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0));
            break;
        case 'rating_asc':
            sorted.sort((a, b) => (a.averageRating || 0) - (b.averageRating || 0));
            break;
        case 'reviews_desc':
            sorted.sort((a, b) => (b.totalReviews || 0) - (a.totalReviews || 0));
            break;
        case 'reviews_asc':
            sorted.sort((a, b) => (a.totalReviews || 0) - (b.totalReviews || 0));
            break;
        case 'newest':
            sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            break;
        case 'name_asc':
            sorted.sort((a, b) => a.name.localeCompare(b.name, 'th'));
            break;
        default:
            break;
    }
    // -----------------------------------------------------------

    if (loading) return <div className="loading">กำลังโหลด...</div>;
    if (err) return <div className="error">{err}</div>;
    if (!sorted.length)
        return <p className="no-results">ไม่พบร้านอาหารที่ค้นหา ลองเปลี่ยนคำค้นหาหรือตัวกรองดูนะครับ</p>;

    return (
        <div className="restaurant-grid">
            {sorted.map((r) => (
                <RestaurantCard
                    key={r.id}
                    restaurant={r}
                    onClick={() => onSelectRestaurant?.(r.id)}
                />
            ))}
        </div>
    );
}

export default RestaurantList;