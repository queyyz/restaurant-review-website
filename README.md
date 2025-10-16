# Restaurant Review Website

## รายละเอียดโปรเจค
เว็บสำหรับค้นหาและรีวิวร้านอาหารแบบง่าย ใช้ข้อมูลจากไฟล์ JSON ไม่ต้องตั้งฐานข้อมูลให้ยุ่งยาก ผู้ใช้สามารถค้นหา กรอง ดูรายละเอียดร้าน และเพิ่มรีวิว ซึ่งระบบจะคำนวณคะแนนเฉลี่ยให้แบบอัตโนมัติ

## เทคโนโลยีที่ใช้
- Frontend: React 18 + Vite
- Backend: Node.js + Express
- Database: JSON File Storage

## Features ที่ทำได้
### Required Features (70 คะแนน)
- [✅] แสดงรายการร้านอาหาร
- [✅] ค้นหาร้าน
- [✅] กรองตามหมวด/rating/ราคา
- [✅] ดูรายละเอียดร้าน
- [✅] เพิ่มรีวิว
- [✅] Validation
- [✅] อัพเดท rating อัตโนมัติ

### Bonus Features (ถ้ามี)
- [ ] Sort restaurants
- [ ] Responsive design
- [ ] Animations

## วิธีติดตั้งและรัน

### Backend
\`\`\`bash
cd backend
npm install
cp .env.example .env
npm run dev
\`\`\`

### Frontend
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

## API Endpoints
- GET `/api/restaurants` - ดึงรายการร้านทั้งหมด
- GET `/api/restaurants/:id` - ดึงร้านตาม ID
- POST `/api/reviews` - เพิ่มรีวิว
- GET `/api/stats` - ดึงสถิติ

## Screenshots
### หน้าแรก
![Home](/images/image.png)

### รายละเอียดร้าน
![Detail](/images/image1.png)

### ฟอร์มรีวิว
![Review](/images/image3.png)
![Review](/images/image4.png)

## ผู้พัฒนา
- Tanapol Treerattananupap
- 67543210070-8
- Tanapol_tr671@live.rmutl.ac.th

## License
MIT License