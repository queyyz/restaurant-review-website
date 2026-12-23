const express = require('express');
const router = express.Router();
const { readJsonFile, writeJsonFile } = require('../utils/fileManager');
const { validateReview } = require('../middleware/validation');

// ========================================
// GET /api/reviews/:restaurantId - ดึงรีวิวทั้งหมดของร้านนั้น
// ========================================
router.get('/:restaurantId', async (req, res) => {
    try {
        const { restaurantId } = req.params;
        const id = parseInt(restaurantId);

        const reviews = await readJsonFile('reviews.json');

        // ✅ กรองเฉพาะรีวิวของร้านนี้
        const restaurantReviews = reviews.filter(r => r.restaurantId === id);

        // ✅ เรียงจากใหม่สุด -> เก่าสุด
        restaurantReviews.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        res.json({
            success: true,
            data: restaurantReviews,
            total: restaurantReviews.length
        });
    } catch (error) {
        console.error('Error fetching reviews:', error);
        res.status(500).json({
            success: false,
            message: 'เกิดข้อผิดพลาดในการดึงรีวิว'
        });
    }
});

// ========================================
// POST /api/reviews - เพิ่มรีวิวใหม่
// Body: { restaurantId, userName, rating, comment, visitDate? }
// ========================================
router.post('/', validateReview, async (req, res) => {
    try {
        const { restaurantId, userName, rating, comment, visitDate } = req.body;

        // ✅ อ่านข้อมูลปัจจุบัน
        const reviews = await readJsonFile('reviews.json');
        const restaurants = await readJsonFile('restaurants.json');

        const id = parseInt(restaurantId);

        // ✅ ตรวจสอบว่ามีร้านนี้จริง
        const restaurantIndex = restaurants.findIndex(r => r.id === id);
        if (restaurantIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'ไม่พบร้านอาหารนี้'
            });
        }
        const restaurant = restaurants[restaurantIndex];

        // ✅ สร้างรีวิวใหม่
        const newReview = {
            id: reviews.length ? Math.max(...reviews.map(r => r.id || 0)) + 1 : 1,
            restaurantId: id,
            userName: String(userName || 'anonymous').trim(),
            rating: parseInt(rating),
            comment: String(comment || '').trim(),
            visitDate: visitDate || new Date().toISOString().split('T')[0],
            createdAt: new Date().toISOString()
        };

        // ✅ บันทึกรีวิว
        reviews.push(newReview);
        await writeJsonFile('reviews.json', reviews);

        // ✅ อัปเดต averageRating และ totalReviews ของร้านนั้น
        const restaurantReviews = reviews.filter(r => r.restaurantId === id);
        const totalRating = restaurantReviews.reduce((sum, r) => sum + (parseInt(r.rating) || 0), 0);
        const newAverageRating = restaurantReviews.length ? totalRating / restaurantReviews.length : 0;

        restaurants[restaurantIndex].averageRating = Math.round(newAverageRating * 10) / 10;
        restaurants[restaurantIndex].totalReviews = restaurantReviews.length;

        // รีวิวบันทึกแล้ว ถ้าบันทึกคะแนนไม่ได้จึงไม่ตอบ error ไม่อย่างนั้นผู้ใช้จะส่งรีวิวซ้ำ
        // คะแนนจะถูกคำนวณใหม่จากรีวิวทั้งหมดเมื่อมีรีวิวถัดไป
        try {
            await writeJsonFile('restaurants.json', restaurants);
        } catch {
            console.error(`Rating of restaurant ${id} was not saved`);
        }

        // ✅ ส่งข้อมูลกลับ
        res.status(201).json({
            success: true,
            message: 'เพิ่มรีวิวสำเร็จ',
            data: newReview,
            restaurant: {
                id: restaurants[restaurantIndex].id,
                name: restaurants[restaurantIndex].name,
                averageRating: restaurants[restaurantIndex].averageRating,
                totalReviews: restaurants[restaurantIndex].totalReviews
            }
        });
    } catch (error) {
        console.error('Error adding review:', error);
        res.status(500).json({
            success: false,
            message: 'เกิดข้อผิดพลาดในการเพิ่มรีวิว'
        });
    }
});

module.exports = router;