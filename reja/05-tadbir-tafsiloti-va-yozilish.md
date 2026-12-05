# 5-bosqich: Tadbir tafsiloti va tadbirga yozilish / chiqish

> **Maqsad:** Tadbir ustiga bosganda to‘liq ma’lumot sahifasini ochish va foydalanuvchiga bir tugma bilan tadbirga yozilish yoki undan chiqish imkonini berish.

---

## 1. Foydalaniladigan API endpointlar

| Method | Endpoint | Kim kira oladi? | Vazifasi |
| --- | --- | --- | --- |
| `GET` | `/api/v1/events/{id}/` | Hamma | Tadbirning to‘liq ma’lumotini olish |
| `POST` | `/api/v1/events/{id}/register/` | Login qilgan | Tadbirga yozilish (`201 Created`) |
| `POST` | `/api/v1/events/{id}/unregister/` | Login qilgan | Tadbirdan chiqish (`200 OK`) |

---

## 2. Qaysi holatda qaysi tugma ko‘rinadi?

1. **Login qilmagan mehmon:**
   - `"Yozilish uchun tizimga kiring"` tugmasi (bosilsa `/login` ga olib boradi).
2. **Login qilgan foydalanuvchi (`is_registered === false`):**
   - Agar `status === "closed"`: `"Ro‘yxatdan o‘tish yopilgan"` (tugma o‘chiq).
   - Agar `is_finished === true`: `"Tadbir yakunlangan"`.
   - Agar `available_seats === 0`: `"Bo‘sh joy qolmagan"`.
   - Aks holda: **"Tadbirga yozilish"** tugmasi (`POST .../register/`).
3. **Allaqachon yozilgan foydalanuvchi (`is_registered === true`):**
   - **"Yozilishni bekor qilish"** tugmasi (`POST .../unregister/`).

### Biznes xatolarni chiroyli ko‘rsatish:
Serverdan `400` qaytsa (`event_closed`, `event_started`, `already_registered`, `event_full`, `not_registered`), backendning `detail` xabarini ekranda aniq ko‘rsatamiz va muvaffaqiyatli amaldan so‘ng tadbir ma’lumotini qayta yuklaymiz (`registered_count`, `available_seats`, `is_registered` yangilanishi uchun).

---

## 3. Tekshiruv ro‘yxati (Checklist)

- [ ] `/events/:id` sahifasi `description`, `start_at`, `end_at`, `location`, `registered_count`, `available_seats` ni ko‘rsatadi.
- [ ] `Tadbirga yozilish` bosilganda `POST /register/` ishlaydi va sonlar darhol yangilanadi.
- [ ] `Yozilishni bekor qilish` bosilganda `POST /unregister/` ishlaydi.
- [ ] Joy to‘lgan yoki tadbir yopilgan bo‘lsa tushunarli xabar chiqadi.
