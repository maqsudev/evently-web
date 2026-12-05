# 8-bosqich: UI sayqallash, Loading/Empty holatlar va yakuniy tekshiruv

> **Maqsad:** Ilovani o‘qilishi oson, telefon va kompyuterda qulay ko‘rinadigan holatga keltirish hamda barcha rollar bo‘yicha to‘liq tekshirib chiqish.

---

## 1. Foydalanuvchi tajribasini yaxshilash (UX)

1. **Loading va Empty holatlar:**
   - Ma’lumot yuklanayotganda `"Yuklanmoqda..."` ko‘rsatish.
   - Ro‘yxat bo‘sh bo‘lganda `"Hozircha tadbirlar topilmadi"` yoki `"Siz hali birorta tadbirga yozilmagansiz"` yozuvini chiqarish.
2. **Sana va vaqtni chiroyli formatlash:**
   - Backenddan keladigan ISO vaqtni (`2026-12-20T14:00:00+05:00`) bitta yordamchi funksiya (`formatDateTime`) bilan tushunarli ko‘rinishga keltirish (masalan: `20.12.2026, 14:00`).
3. **Sodda responsive CSS:**
   - Kartochkalar kompyuterda 2–3 ustunda, telefonda 1 ustunda chiqishi.
   - Xato xabarlari qizil, muvaffaqiyat xabarlari yashil bannerda ko‘rinishi.

---

## 2. Yakuniy sinov stsenariylari (3 ta rol bo‘yicha)

1. **Mehmon (login qilmagan):**
   - Tadbirlar ro‘yxatini ko‘radi, qidiradi, filtrlaydi.
   - Tadbir tafsilotini ochadi, `"Yozilish uchun tizimga kiring"` tugmasini ko‘radi.
2. **Oddiy foydalanuvchi (`user`):**
   - Ro‘yxatdan o‘tadi va login qiladi.
   - Tadbirga yoziladi → `Mening tadbirlarim` da ko‘radi → bekor qiladi.
   - Profilini tahrirlaydi va Telegram bot havolasini oladi.
3. **Admin (`admin`):**
   - Yangi tadbir yaratadi, tahrirlaydi, qatnashuvchilarni ko‘radi, tadbirni yopadi va o‘chiradi.

---

## 3. Tekshiruv ro‘yxati (Checklist)

- [ ] Barcha 16 ta frontend API endpoint real backendda sinab ko‘rildi.
- [ ] `Loading`, `Empty` va `Error` holatlari barcha sahifalarda bor.
- [ ] Telefon ekranida (375px) sahifalar buzilmaydi.
- [ ] `README.md` da frontendni ishga tushirish qo‘llanmasi yozildi.
