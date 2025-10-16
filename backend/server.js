const express = require('express');
const cors = require('cors');
require('dotenv').config();

const restaurantRoutes = require('./routes/restaurants');
const reviewRoutes = require('./routes/reviews');
const { readJsonFile } = require('./utils/fileManager');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.json({
        message: '🍜 Restaurant Review API',
        version: '1.0.0',
        endpoints: {
            restaurants: '/api/restaurants',
            reviews: '/api/reviews',
            stats: '/api/stats'
        }
    });
});

app.use('/api/restaurants', restaurantRoutes);
app.use('/api/reviews', reviewRoutes);

// Stats
app.get('/api/stats', async (req, res) => {
    try {
        const restaurants = await readJsonFile('restaurants.json');
        const reviews = await readJsonFile('reviews.json');

        const totalRestaurants = restaurants.length;
        const totalReviews = reviews.length;

        const rated = restaurants.filter(r => (r.totalReviews || 0) > 0);
        const avg = rated.length
            ? rated.reduce((s, r) => s + (Number(r.averageRating) || 0), 0) / rated.length
            : 0;
        const averageRating = Math.round(avg * 10) / 10;

        const topRatedRestaurants = [...restaurants]
            .filter(r => (r.totalReviews || 0) > 0)
            .sort((a, b) => {
                if (b.averageRating !== a.averageRating) return b.averageRating - a.averageRating;
                return (b.totalReviews || 0) - (a.totalReviews || 0);
            })
            .slice(0, 5);

        res.json({ success: true, data: { totalRestaurants, totalReviews, averageRating, topRatedRestaurants } });
    } catch (err) {
        console.error('Error fetching stats:', err);
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาดในการดึงสถิติ' });
    }
});

// 404
app.use('*', (req, res) => {
    res.status(404).json({ success: false, message: 'API endpoint not found' });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📝 Environment: ${process.env.NODE_ENV}`);
});