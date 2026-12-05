# 2-bosqich: Umumiy API yordamchisi (`api.js`) va xatolarni ushlash

> **Maqsad:** Har bir sahifada `fetch`, header va xato tekshiruvini qayta-qayta yozmaslik uchun bitta sodda va tushunarli API yordamchi funksiyasini yozish.

---

## 1. Nega bitta umumiy funksiya kerak?

Frontendda 16 ta API endpointga murojaat qilamiz. Agar har birida `Authorization: Bearer ...` va xatolarni qo‘lda yozsak, kod cho‘zilib ketadi.
Shuning uchun `src/api/client.js` faylida bitta `apiRequest(path, options)` funksiyasini yaratamiz:

1. `VITE_API_URL` + `path` ni birlashtiradi (masalan: `/api/v1/events/`).
2. Agar `localStorage` da `access` token bo‘lsa, avtomatik `Authorization: Bearer <access>` headerini qo‘shadi.
3. JSON yuboradi va kelgan javobni JSON qilib qaytaradi (`204 No Content` bo‘lsa `null`).
4. `401 Unauthorized` qaytsa, `refresh` token bilan `POST /api/v1/auth/token/refresh/` ga so‘rov yuborib, yangi `access` oladi va oldingi so‘rovni qayta urinadi.

---

## 2. Backend xato formatlarini tushunish

Backend 3 xil ko‘rinishda xato qaytaradi:

| HTTP Status | Backend javobi | Frontend nima ko‘rsatishi kerak? |
| --- | --- | --- |
| `400` (Biznes xato) | `{"detail": "Bo‘sh joy qolmagan.", "code": "event_full"}` | `detail` matnini qizil xabar qilib chiqaradi |
| `400` (Maydon xatosi) | `{"end_at": ["Tugash vaqti boshlanish vaqtidan keyin bo‘lishi kerak."]}` | Maydon nomlari va xato matnlarini birlashtirib ko‘rsatadi |
| `401` / `403` / `404` | Token yo‘q/eskirgan, huquq yetmaydi, topilmadi | `401` da refresh/logout; `403` da "Ruxsat yo‘q"; `404` da "Topilmadi" |

---

## 3. Foydalaniladigan API

| Method | Endpoint | Vazifasi |
| --- | --- | --- |
| `POST` | `/api/v1/auth/token/refresh/` | `{"refresh": "..."}` yuborib yangi `{"access": "..."}` olish |

---

## 4. Tekshiruv ro‘yxati (Checklist)

- [ ] `src/api/client.js` faylida `apiRequest` funksiyasi yozildi.
- [ ] So‘rovlarga `access` token avtomatik qo‘shilmoqda.
- [ ] `400` biznes xatolar (`detail`) va maydon xatolari o‘qiladigan matnga aylantirilmoqda.
- [ ] `401` kelganda `/api/v1/auth/token/refresh/` orqali token yangilanadi; refresh ham eskirsa tokenlar tozalanadi.
