# Evently Frontend (`evently-web`)

`evently` backend API lari asosida React + Vite (JavaScript) va `react-router-dom` yordamida qurilgan tadbirlar platformasi frontendi.

## Talablar

- Node.js 18+ va `npm`
- Ishlab turgan `evently` backend serveri (`http://127.0.0.1:8000`, CORS da `http://localhost:5173` ruxsat etilgan bo‘lishi kerak)

## Ishga tushirish

1. Bog‘liqliklarni o‘rnatish:

```bash
npm install
```

2. Muhit o‘zgaruvchisini sozlash (`.env.example` dan nusxa oling):

```bash
cp .env.example .env
```

`.env` fayli ichida backend manzili ko‘rsatiladi:

```env
VITE_API_URL=http://127.0.0.1:8000
```

3. Dasturni ishga tushirish:

```bash
npm run dev
```

Brauzerda `http://localhost:5173` manzilini oching.

4. Production build olish:

```bash
npm run build
```

## Papka tuzilmasi

```text
src/
├── api/
│   └── client.js                 # Umumiy fetch yordamchisi, JWT refresh va xato formatlash
├── context/
│   └── AuthContext.jsx           # Foydalanuvchi holati (user, login, register, logout)
├── components/
│   ├── AdminEventForm.jsx        # Admin tadbir yaratish va tahrirlash formasi
│   ├── EventCard.jsx             # Tadbir kartochkasi
│   ├── Feedback.jsx              # LoadingState, EmptyState, AlertBanner
│   ├── Navbar.jsx                # Rolga qarab menyu
│   └── ParticipantsPanel.jsx     # Tadbir qatnashuvchilari jadvali
├── pages/
│   ├── Admin.jsx                 # /admin — Admin boshqaruv paneli
│   ├── EventDetail.jsx           # /events/:id — Tadbir tafsiloti va yozilish
│   ├── Events.jsx                # / — Tadbirlar ro‘yxati, qidiruv, filtr, pagination
│   ├── Login.jsx                 # /login — Tizimga kirish
│   ├── MyRegistrations.jsx       # /my-registrations — Mening tadbirlarim
│   ├── Profile.jsx               # /profile — Profil tahrirlash va Telegram botni ulash
│   └── Register.jsx              # /register — Ro‘yxatdan o‘tish
├── utils/
│   └── format.js                 # Sana-vaqt, holat va joylarni formatlash funksiyalari
├── App.jsx                       # Asosiy sahifa yo‘nalishlari (Routes)
├── index.css                     # Umumiy va responsive stillar
└── main.jsx
```

## Sahifalar va rollar

- **Mehmon:** `/` (tadbirlar ro‘yxati va filtrlar), `/events/:id` (tafsilot), `/login`, `/register`
- **Oddiy foydalanuvchi (`user`):** tadbirga yozilish/bekor qilish, `/my-registrations` (`Faol` / `Bekor qilingan`), `/profile` (ma’lumotlarni tahrirlash va Telegram botni ulash)
- **Admin (`admin`):** `/admin` (tadbir yaratish, tahrirlash, yopish, o‘chirish va qatnashuvchilar ro‘yxati)
