# 1-bosqich: Loyihani tushunish, muhitni sozlash va birinchi API ulanishi

> **Maqsad:** Frontend backend bilan qanday ishlashini sodda tilda tushunish, React + Vite (oddiy JavaScript) loyihasini yaratish va birinchi `GET` so‘rovini backendga yuborish.

---

## 1. Frontend va Backend qanday gaplashadi?

Backend (`evently`) allaqachon tayyor va `http://127.0.0.1:8000` manzilida ishlaydi.
Frontend (`evently-web`) esa brauzerda (`http://localhost:5173`) ochiladi va foydalanuvchi ko‘radigan ekranlarni chizadi.

```text
[ Brauzer: React Frontend ]  ──(HTTP JSON: fetch)──▶  [ Django REST API ]
   http://localhost:5173                               http://127.0.0.1:8000
```

### Muhim 2 ta narsa:
1. **CORS:** Backend `.env` faylida `CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173` ochiq. Shuning uchun Vite (`5173` port) backendga bemalol so‘rov yubora oladi.
2. **TypeScript emas, oddiy JavaScript:** O‘rganish oson va tez bo‘lishi uchun `.jsx` / `.js` fayllardan foydalanamiz.

---

## 2. Loyihaning sodda papka tuzilmasi

```text
evently-web/
├── .env                  # Backend manzili: VITE_API_URL=http://127.0.0.1:8000
├── package.json
├── index.html
└── src/
    ├── api/              # Backend API bilan gaplashadigan fayllar
    ├── context/          # Login bo‘lgan user holati (AuthContext)
    ├── components/       # Qayta ishlatiladigan qismlar (Navbar, EventCard)
    ├── pages/            # Sahifalar (Events, Login, Register, Profile, Admin)
    ├── App.jsx           # Asosiy yo‘nalishlar (Routes)
    ├── index.css         # Sodda va toza stillar
    └── main.jsx
```

---

## 3. Amaliy qadamlar

1. Backendni ishga tushirib qo‘yish (`evently` papkasida `python manage.py runserver`).
2. `evently-web` ichida Vite + React (JavaScript) loyihasini ochish va `react-router-dom` o‘rnatish.
3. `.env` faylida `VITE_API_URL=http://127.0.0.1:8000` ko‘rsatish.
4. Sinov uchun `GET /api/v1/events/` manziliga oddiy `fetch` yuborib, konsol yoki ekranda tadbirlar ro‘yxatini ko‘rish.

---

## 4. Tekshiruv ro‘yxati (Checklist)

- [ ] Backend `http://127.0.0.1:8000/api/docs/` manzilida ishlab turibdi.
- [ ] Frontend `http://localhost:5173` da ochildi.
- [ ] `.env` faylida `VITE_API_URL` sozlandi.
- [ ] Birinchi `GET /api/v1/events/` so‘rovi CORS xatosiz `200 OK` qaytardi.
