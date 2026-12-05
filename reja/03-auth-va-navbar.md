# 3-bosqich: Ro‘yxatdan o‘tish, Login (JWT) va Navbar

> **Maqsad:** Foydalanuvchi ro‘yxatdan o‘tishi, tizimga kirishi, chiqishi va sahifa yangilanganda ham login holati saqlanib qolishini qilish.

---

## 1. Foydalaniladigan API endpointlar

| Method | Endpoint | Kim kira oladi? | Vazifasi |
| --- | --- | --- | --- |
| `POST` | `/api/v1/auth/register/` | Hamma | Yangi hisob yaratish (`201 Created`) |
| `POST` | `/api/v1/auth/login/` | Hamma | `email` + `password` → `access` va `refresh` token olish |
| `GET` | `/api/v1/auth/me/` | Login qilgan | Joriy user ma’lumotlari (`id`, `email`, `first_name`, `last_name`, `phone_number`, `role`) |

---

## 2. Qanday ishlaydi? (Oddiy oqim)

1. **Ro‘yxatdan o‘tish (`/register`):**
   - Forma maydonlari: `email`, `first_name`, `last_name`, `phone_number` (`+998901234567`), `password` (kamida 8 ta belgi), `password_confirm`.
   - Muvaffaqiyatli bo‘lsa foydalanuvchini `/login` sahifasiga yo‘naltiramiz (yoki darhol login qildiramiz).
2. **Kirish (`/login`):**
   - `email` va `password` yuboriladi.
   - Qaytgan `access` va `refresh` tokenlar `localStorage` ga saqlanadi.
   - Keyin `GET /api/v1/auth/me/` chaqirilib, `user` obyekti `AuthContext` ichiga qo‘yiladi.
3. **Sahifa yangilanganda:**
   - Agar `localStorage` da `access` token bo‘lsa, ilova ochilganda bir marta `GET /api/v1/auth/me/` so‘rovini yuborib userni tiklaymiz.
4. **Navbar (yuqori menyu):**
   - Mehmon: `Tadbirlar`, `Kirish`, `Ro‘yxatdan o‘tish`.
   - Login qilgan user: `Tadbirlar`, `Mening tadbirlarim`, `Profil`, `Chiqish`.
   - Agar `user.role === "admin"` bo‘lsa: qo‘shimcha `Admin panel` havolasi ham ko‘rinadi.

---

## 3. Tekshiruv ro‘yxati (Checklist)

- [ ] `AuthContext` yaratildi (`user`, `loading`, `login`, `logout`, `refreshUser`).
- [ ] Ro‘yxatdan o‘tish sahifasi backend validatsiya xatolarini ko‘rsatadi.
- [ ] Login sahifasi tokenlarni saqlaydi va `user` ni yuklaydi.
- [ ] `Chiqish` bosilganda tokenlar o‘chiriladi va `user` `null` bo‘ladi.
- [ ] Sahifani refresh qilganda user login holati yo‘qolmaydi.
