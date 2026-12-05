# Evently Frontend — 8 bosqichli o‘rganish va ishlab chiqish rejasi

> **Maqsad:** `evently` backend API lari asosida o‘rganuvchi uchun sodda, tushunarli va bosqichma-bosqich frontend yozish.
>
> **Texnologiya:** React + Vite (oddiy JavaScript, TypeScript'siz) + oddiy CSS + `react-router-dom`.
>
> **Backend manzili:** `http://127.0.0.1:8000` (Swagger: `http://127.0.0.1:8000/api/docs/`).

---

## Loyihaning umumiy tuzilmasi

```text
evently-web/
├── .env                  # VITE_API_URL=http://127.0.0.1:8000
├── package.json
├── index.html
├── REJA.md               # Ushbu umumiy 8 bosqichli reja
├── reja/                 # Har bir bosqich uchun alohida fayllar (01..08)
└── src/
    ├── api/              # Backend bilan gaplashadigan fayl (client.js)
    ├── context/          # Login bo‘lgan user holati (AuthContext.jsx)
    ├── components/       # Navbar, EventCard kabi umumiy qismlar
    ├── pages/            # Sahifalar (Events, EventDetail, Login, Register, Profile, Admin)
    ├── App.jsx           # Sahifa yo‘nalishlari (Routes)
    ├── index.css         # Sodda va toza stillar
    └── main.jsx
```

---

## 1-bosqich: Loyihani tushunish, muhitni sozlash va birinchi API ulanishi

- Frontend (`http://localhost:5173`) va Backend (`http://127.0.0.1:8000`) `fetch` va JSON orqali qanday gaplashishini tushunish.
- Backendda `CORS_ALLOWED_ORIGINS` ichida `http://localhost:5173` ochiq ekanini tekshirish.
- React + Vite (JavaScript) loyihasini ochish, `react-router-dom` o‘rnatish, `.env` da `VITE_API_URL=http://127.0.0.1:8000` yozish.
- Birinchi test: `GET /api/v1/events/` ga so‘rov yuborib, `200 OK` javobini olish.

**Tekshiruv:**
- [ ] Backend `http://127.0.0.1:8000` da ishlab turibdi.
- [ ] Frontend `http://localhost:5173` da ochildi.
- [ ] Birinchi `GET /api/v1/events/` so‘rovi CORS xatosiz ishladi.

---

## 2-bosqich: Umumiy API yordamchisi (`src/api/client.js`) va xatolarni ushlash

- Har bir sahifada `fetch`, header va xato tekshiruvini takrorlamaslik uchun bitta `apiRequest(path, options)` funksiyasini yozish.
- `localStorage` dan `access` tokenni olib, avtomatik `Authorization: Bearer <access>` qo‘shish.
- Backendning 3 xil xato formatini tushunarli matnga aylantirish:
  - Biznes xato (`400`): `{"detail": "Bo‘sh joy qolmagan.", "code": "event_full"}`
  - Maydon xatosi (`400`): `{"end_at": ["Tugash vaqti boshlanish vaqtidan keyin bo‘lishi kerak."]}`
  - Huquq xatolari: `401` (token yo‘q/eskirgan), `403` (ruxsat yo‘q), `404` (topilmadi).
- `401 Unauthorized` qaytsa, `POST /api/v1/auth/token/refresh/` orqali `refresh` token bilan yangi `access` token olib, so‘rovni qayta urinish.

**Foydalaniladigan API:**
- `POST /api/v1/auth/token/refresh/`

**Tekshiruv:**
- [ ] `apiRequest` funksiyasi token qo‘shadi va xatolarni chiroyli chiqaradi.
- [ ] `401` bo‘lganda token avtomatik yangilanadi.

---

## 3-bosqich: Ro‘yxatdan o‘tish, Login (JWT) va Navbar

- `AuthContext.jsx` yaratish: `user`, `loading`, `login()`, `logout()`, `refreshUser()`.
- Ro‘yxatdan o‘tish sahifasi (`/register`): `email`, `first_name`, `last_name`, `phone_number` (`+998...`), `password`, `password_confirm`.
- Kirish sahifasi (`/login`): `email` + `password` → `access` va `refresh` tokenlarni `localStorage` ga saqlash va `GET /api/v1/auth/me/` orqali userni yuklash.
- Sahifa refresh qilinganda `access` token bo‘lsa userni avtomatik tiklash.
- `Navbar` da holatga qarab tugmalarni ko‘rsatish:
  - Mehmon: `Tadbirlar`, `Kirish`, `Ro‘yxatdan o‘tish`
  - User: `Tadbirlar`, `Mening tadbirlarim`, `Profil`, `Chiqish`
  - Admin (`user.role === "admin"`): qo‘shimcha `Admin panel` havolasi.

**Foydalaniladigan API lar:**
- `POST /api/v1/auth/register/`
- `POST /api/v1/auth/login/`
- `GET /api/v1/auth/me/`

**Tekshiruv:**
- [ ] Yangi user ro‘yxatdan o‘ta oladi va login qiladi.
- [ ] Sahifa yangilanganda login holati saqlanadi.
- [ ] `Chiqish` bosilganda tokenlar tozalanadi.

---

## 4-bosqich: Tadbirlarni ko‘rish, qidirish, filtrlash va sahifalash

- Bosh sahifada (`/`) tadbirlar ro‘yxatini kartochkalarda chiqarish (`title`, `event_type`, `location`, `start_at`, `status`, `is_registered`).
- `capacity === null` bo‘lsa `"Cheklanmagan"`, aks holda `"Qolgan joy: available_seats / capacity"` ko‘rsatish.
- Qidiruv va filtrlar paneli:
  - `search` — matn bo‘yicha qidiruv
  - `event_type` — `seminar` | `masterclass` | `training`
  - `status` — `open` | `closed`
  - `upcoming=true` — faqat kelgusi tadbirlar
  - `ordering` — `start_at`, `-start_at`, `created_at`, `-created_at`
- `count`, `next`, `previous` asosida `Oldingi` / `Keyingi` sahifalash (`page`).

**Foydalaniladigan API:**
- `GET /api/v1/events/`

**Tekshiruv:**
- [ ] Tadbirlar kartochkalarda chiqmoqda.
- [ ] Qidiruv, filtr, saralash va sahifalash to‘g‘ri ishlayapti.

---

## 5-bosqich: Tadbir tafsiloti va tadbirga yozilish / chiqish

- `/events/:id` sahifasida tadbirning barcha ma’lumotlarini ko‘rsatish (`description`, `start_at`, `end_at`, `location`, `registered_count`, `available_seats`, `is_finished`, `is_registered`).
- Tugma mantiqi:
  - Mehmon → `"Yozilish uchun tizimga kiring"` (`/login` ga yo‘naltirish)
  - `is_registered === true` → `"Yozilishni bekor qilish"`
  - `status === "closed"` → `"Ro‘yxatdan o‘tish yopilgan"`
  - `is_finished === true` → `"Tadbir yakunlangan"`
  - `available_seats === 0` → `"Bo‘sh joy qolmagan"`
  - Aks holda → `"Tadbirga yozilish"`
- Biznes xatolarni (`event_closed`, `event_started`, `already_registered`, `event_full`, `not_registered`) ekranda aniq ko‘rsatish.

**Foydalaniladigan API lar:**
- `GET /api/v1/events/{id}/`
- `POST /api/v1/events/{id}/register/`
- `POST /api/v1/events/{id}/unregister/`

**Tekshiruv:**
- [ ] Yozilish va bekor qilishdan keyin joylar soni va tugma darhol yangilanadi.
- [ ] Xatolar foydalanuvchiga tushunarli ko‘rinadi.

---

## 6-bosqich: Mening tadbirlarim, Profilni tahrirlash va Telegram botni ulash

- **Mening tadbirlarim (`/my-registrations`):** `Faol (active)` va `Bekor qilingan (cancelled)` bo‘limlari bilan yozilgan tadbirlar ro‘yxati.
- **Profil (`/profile`):** `email` va `role` ni faqat ko‘rsatish; `first_name`, `last_name`, `phone_number` ni tahrirlab saqlash.
- **Telegram ulash:** `"Telegram botni ulash"` tugmasi bosilganda havola olib, yangi oynada Telegram botni ochish (`POST /api/v1/telegram/confirm/` faqat botning o‘zi uchun).

**Foydalaniladigan API lar:**
- `GET /api/v1/me/registrations/?status=active|cancelled`
- `GET /api/v1/auth/me/` va `PATCH /api/v1/auth/me/`
- `POST /api/v1/telegram/link/`

**Tekshiruv:**
- [ ] Foydalanuvchi o‘z tadbirlarini ko‘ra oladi.
- [ ] Profil yangilanadi va Telegram havolasi ochiladi.

---

## 7-bosqich: Admin panel — Tadbir boshqaruvi va qatnashuvchilar

- Faqat `user?.role === "admin"` bo‘lganda ochiladigan Admin sahifa va tugmalar.
- Yangi tadbir yaratish va tahrirlash formasi (`capacity: null` — cheklanmagan joy tanlovi bilan, `capacity_too_low` xatosini ko‘rsatish).
- Tadbirni yopish (`close`) va o‘chirish (`delete`, tasdiqlash bilan).
- Tadbir qatnashuvchilari jadvali (`full_name`, `email`, `phone_number`, `registered_at`).

**Foydalaniladigan API lar:**
- `POST /api/v1/events/`
- `PATCH /api/v1/events/{id}/`
- `POST /api/v1/events/{id}/close/`
- `DELETE /api/v1/events/{id}/`
- `GET /api/v1/events/{id}/participants/`

**Tekshiruv:**
- [ ] Oddiy user admin amallarini ko‘rmaydi.
- [ ] Admin tadbir yaratadi, tahrirlaydi, yopadi, o‘chiradi va qatnashuvchilarni ko‘radi.

---

## 8-bosqich: UX sayqallash, Loading/Empty holatlar va yakuniy tekshiruv

- Barcha sahifalarda `Yuklanmoqda...`, `Ma’lumot topilmadi` va xato/muvaffaqiyat xabarlarini bir xil ko‘rinishga keltirish.
- Sana-vaqtni (`2026-12-20T14:00:00+05:00`) o‘qishga qulay formatga (`20.12.2026, 14:00`) o‘tkazish funksiyasi.
- Telefon va kompyuter ekranlari uchun sodda responsive CSS.
- 3 ta rol (Mehmon, Oddiy user, Admin) bo‘yicha barcha 16 ta API endpointni to‘liq sinovdan o‘tkazish va `README.md` yozish.

**Tekshiruv:**
- [ ] Barcha 16 ta frontend API endpoint real backend bilan sinab ko‘rildi.
- [ ] Telefon (375px) va kompyuterda dizayn buzilmaydi.
- [ ] Loyihani ishga tushirish bo‘yicha `README.md` tayyor.
