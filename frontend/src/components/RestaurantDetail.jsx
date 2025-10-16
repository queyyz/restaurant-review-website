// frontend/src/components/RestaurantDetail.jsx
import { useEffect, useState } from 'react';
import { getRestaurantById } from '../services/api';
import ReviewForm from './ReviewForm';
import ReviewList from './ReviewList';

export default function RestaurantDetail({ restaurantId, onBack }) {
    const [restaurant, setRestaurant] = useState(null);
    const [loading, setLoading] = useState(false);
    const [err, setErr] = useState('');

    const load = async (signal) => {
        setLoading(true);
        setErr('');
        try {
            const res = await getRestaurantById(restaurantId, signal); // รองรับ signal
            setRestaurant(res?.data || null);
        } catch (e) {
            if (e.name !== 'AbortError') setErr(e.message || 'เกิดข้อผิดพลาดในการโหลดข้อมูลร้าน');
        } finally {
            if (!signal?.aborted) setLoading(false);
        }
    };

    useEffect(() => {
        if (!restaurantId) return;
        const controller = new AbortController();
        load(controller.signal);
        return () => controller.abort();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [restaurantId]);

    // ให้มีปุ่ม "กลับ" อยู่เสมอ แม้ error หรือไม่พบร้าน
    return (
        <div className="container">
            <button className="button" onClick={onBack} style={{ marginBottom: 12 }}>
                ← กลับ
            </button>

            {loading && <p>Loading...</p>}

            {!loading && err && (
                <div className="error" style={{ marginBottom: 12 }}>{err}</div>
            )}

            {!loading && !err && !restaurant && (
                <div className="error" style={{ marginBottom: 12 }}>ไม่พบร้านอาหาร</div>
            )}

            {!loading && !err && restaurant && (
                <>
                    <img
                        src={restaurant.image}
                        alt={restaurant.name}
                        style={{ width: '100%', maxHeight: 360, objectFit: 'cover', borderRadius: 12, marginBottom: 12 }}
                    />
                    <h2>{restaurant.name}</h2>
                    <div className="small">หมวด: {restaurant.category}</div>
                    <div className="small">
                        ⭐ {Number(restaurant.averageRating || 0).toFixed(1)} ({restaurant.totalReviews} รีวิว)
                    </div>
                    <p>{restaurant.description}</p>
                    <p className="small">📍 {restaurant.location} | ⏰ {restaurant.openHours} | ☎️ {restaurant.phone}</p>

                    <h3 style={{ marginTop: 16 }}>รีวิวล่าสุด</h3>
                    <ReviewList reviews={restaurant.reviews || []} />

                    <ReviewForm
                        restaurantId={restaurantId}
                        onReviewAdded={() => {
                            const controller = new AbortController();
                            load(controller.signal); // ส่งรีวิวแล้วรีโหลดรายละเอียด+รีวิว
                        }}
                    />
                </>
            )}
        </div>
    );
}