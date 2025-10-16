// frontend/src/services/api.js
const API_URL = 'http://localhost:3000/api';

// helper เล็ก ๆ
async function fetchJSON(url, options = {}) {
    const res = await fetch(url, options);
    if (!res.ok) {
        let msg = 'Request failed';
        try {
            const data = await res.json();
            msg = data?.message || msg;
        } catch { }
        const err = new Error(msg);
        err.status = res.status;
        throw err;
    }
    return res.json();
}

/** ดึงร้านทั้งหมด (รองรับ abort signal) */
export const getRestaurants = async (filters = {}, signal) => {
    try {
        const qs = new URLSearchParams();
        if (filters.search) qs.append('search', filters.search);
        if (filters.category) qs.append('category', filters.category);
        if (filters.minRating) qs.append('minRating', filters.minRating);
        if (filters.priceRange) qs.append('priceRange', filters.priceRange);

        const url = qs.toString()
            ? `${API_URL}/restaurants?${qs}`
            : `${API_URL}/restaurants`;

        return await fetchJSON(url, { signal }); // ← ใส่ signal
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
};

/** ดึงรายละเอียดร้าน + รีวิว */
export const getRestaurantById = async (id, signal) => {
    const res = await fetch(`${API_URL}/restaurants/${id}`, { signal });
    if (!res.ok) {
        let msg = 'Failed to fetch restaurant details';
        try { const d = await res.json(); msg = d?.message || msg; } catch { }
        const err = new Error(msg);
        err.status = res.status;
        throw err;
    }
    return res.json();
};

/** เพิ่มรีวิวใหม่ */
export const addReview = async (reviewData) => {
    try {
        const url = `${API_URL}/reviews`;
        return await fetchJSON(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(reviewData)
        });
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
};