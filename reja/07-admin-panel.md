# 7-bosqich: Admin panel — Tadbir boshqaruvi va qatnashuvchilar

> **Maqsad:** Faqat `user.role === "admin"` bo‘lgan foydalanuvchilar uchun tadbir yaratish, tahrirlash, yopish, o‘chirish va qatnashuvchilar ro‘yxatini ko‘rish imkoniyatini qurish.

---

## 1. Foydalaniladigan API endpointlar

| Method | Endpoint | Kim kira oladi? | Vazifasi |
| --- | --- | --- | --- |
| `POST` | `/api/v1/events/` | Admin | Yangi tadbir yaratish |
| `PATCH` | `/api/v1/events/{id}/` | Admin | Tadbirni tahrirlash |
| `POST` | `/api/v1/events/{id}/close/` | Admin | Tadbirni yopish (`status: "closed"`) |
| `DELETE` | `/api/v1/events/{id}/` | Admin | Tadbirni o‘chirish (`204 No Content`) |
| `GET` | `/api/v1/events/{id}/participants/` | Admin | Qatnashuvchilar ro‘yxati (sahifalangan) |

---

## 2. Admin sahifalar va himoya

1. **Ruxsat tekshiruvi (Route guard):**
   - Frontendda `user?.role === "admin"` bo‘lmasa admin sahifalarni yashiramiz va `"Sizda admin huquqi yo‘q"` deb ko‘rsatamiz (haqiqiy himoya esa backendda `403 Forbidden` bilan ta’minlanadi).
2. **Tadbir yaratish / tahrirlash formasi:**
   - Maydonlar: `title`, `description`, `event_type` (`seminar` / `masterclass` / `training`), `location`, `start_at`, `end_at`, `capacity`.
   - Checkbox: `"Joylar soni cheklanmagan"` — belgilansa `capacity: null` yuboriladi.
   - Tahrirlashda `capacity_too_low` xatosi qaytsa (ya’ni allaqachon yozilganlar sonidan kam qo‘yilsa), xabarni aniq chiqaramiz.
3. **Tadbirni yopish va o‘chirish:**
   - `Yopish` va `O‘chirish` tugmalarida `window.confirm(...)` bilan oddiy tasdiqlash so‘raymiz.
4. **Qatnashuvchilar ro‘yxati:**
   - Jadvalda: `#`, `full_name`, `email`, `phone_number`, `registered_at`.

---

## 3. Tekshiruv ro‘yxati (Checklist)

- [ ] Admin bo‘lmagan foydalanuvchi admin tugmalarini ko‘rmaydi.
- [ ] Yangi tadbir yaratish (`capacity` son yoki `null`) ishlayapti.
- [ ] Tadbirni tahrirlash, yopish va o‘chirish backend bilan to‘g‘ri ishlayapti.
- [ ] Qatnashuvchilar ro‘yxati sahifalangan holda jadvalda ko‘rinmoqda.
