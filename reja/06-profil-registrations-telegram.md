# 6-bosqich: Mening tadbirlarim, Profilni tahrirlash va Telegram botni ulash

> **Maqsad:** Login qilgan foydalanuvchi o‘zi yozilgan tadbirlarni ko‘rishi, profil ma’lumotlarini yangilashi va Telegram botini bir tugma bilan ulashini yo‘lga qo‘yish.

---

## 1. Foydalaniladigan API endpointlar

| Method | Endpoint | Kim kira oladi? | Vazifasi |
| --- | --- | --- | --- |
| `GET` | `/api/v1/me/registrations/` | Login qilgan | Yozilgan tadbirlar (`?status=active` yoki `?status=cancelled`) |
| `GET` | `/api/v1/auth/me/` | Login qilgan | Profil ma’lumotlarini olish |
| `PATCH` | `/api/v1/auth/me/` | Login qilgan | `first_name`, `last_name`, `phone_number` ni yangilash |
| `POST` | `/api/v1/telegram/link/` | Login qilgan | Telegram bot havolasini olish (`{"link": "https://t.me/..."}`) |

*(Eslatma: `POST /api/v1/telegram/confirm/` endpointini frontend chaqirmaydi — uni Telegram botning o‘zi `X-Bot-Secret` bilan chaqiradi).*

---

## 2. Sahifalar tuzilmasi

1. **Mening tadbirlarim (`/my-registrations`):**
   - 2 ta tab yoki filtr: **Faol (`active`)** va **Bekor qilingan (`cancelled`)**.
   - Har bir kartochkada tadbir nomi (`event.title`), vaqti (`event.start_at`), joyi (`event.location`), holati (`status`).
   - Tadbir ustiga bosib `/events/:id` ga o‘tish va faol bo‘lsa o‘sha yerdan chiqish imkoniyati.
2. **Profil sahifasi (`/profile`):**
   - `email` va `role` maydonlari faqat o‘qish uchun (backend ularni `PATCH` orqali o‘zgartirmaydi).
   - `first_name`, `last_name`, `phone_number` ni tahrirlab `Saqlash` (`PATCH /api/v1/auth/me/`).
   - **Telegram bildirishnomalari bo‘limi:**
     - `"Telegram botni ulash"` tugmasi bosilganda `POST /api/v1/telegram/link/` chaqiriladi.
     - Qaytgan `link` yangi tabda (`target="_blank"`) ochiladi yoki tugma sifatida ko‘rsatiladi — foydalanuvchi Telegramda `/start` bossa eslatmalar kela boshlaydi.

---

## 3. Tekshiruv ro‘yxati (Checklist)

- [ ] `/my-registrations` sahifasida `active` va `cancelled` tablari ishlayapti.
- [ ] Profil formasi `PATCH /api/v1/auth/me/` orqali ma’lumotlarni saqlayapti va `AuthContext` ni yangilayapti.
- [ ] `"Telegram botni ulash"` tugmasi `link` olib Telegram havolasini ochmoqda.
- [ ] Login qilmagan user bu sahifalarga kirmoqchi bo‘lsa `/login` ga yo‘naltirilmoqda.
