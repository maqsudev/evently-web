# 4-bosqich: Tadbirlarni ko‘rish, qidirish, filtrlash va sahifalash

> **Maqsad:** Bosh sahifada barcha tadbirlarni chiroyli kartochkalarda ko‘rsatish, qidiruv, filtr, saralash va sahifalash (pagination) qo‘shish.

---

## 1. Foydalaniladigan API

| Method | Endpoint | Kim kira oladi? |
| --- | --- | --- |
| `GET` | `/api/v1/events/` | Hamma (login qilgan bo‘lsa `is_registered` ham to‘g‘ri qaytadi) |

### Query parametrlar:
- `page=1` — sahifa raqami (har sahifada 10 ta tadbir)
- `search=django` — sarlavha va tavsif bo‘yicha qidiruv
- `event_type=seminar` — turi: `seminar` | `masterclass` | `training`
- `status=open` — holati: `open` | `closed`
- `upcoming=true` — faqat kelgusi tadbirlar (`true` | `false`)
- `ordering=start_at` — saralash (`start_at`, `-start_at`, `created_at`, `-created_at`)

---

## 2. Ekranda nimalar ko‘rinadi?

1. **Filtrlar paneli:**
   - Qidiruv inputi (`search`)
   - Tadbir turi select (`Barchasi`, `Seminar`, `Master-klass`, `Trening`)
   - Holat select (`Barchasi`, `Ochiq`, `Yopiq`)
   - Checkbox: `Faqat kelgusi tadbirlar` (`upcoming=true`)
   - Saralash select (`Yaqinlashayotgan`, `Eng yangi`, va h.k.)
2. **Tadbir kartochkasi (`EventCard`):**
   - `title`, `event_type`, `location`, `start_at` (o‘zbekcha qulay sana-vaqtda)
   - Joylar: `capacity === null` bo‘lsa `"Cheklanmagan"`, aks holda `"Qolgan joy: available_seats / capacity"`
   - Holat nishoni (`open` → Ochiq, `closed` → Yopilgan)
   - Agar `is_registered === true` bo‘lsa `"Siz yozilgansiz"` belgisi
3. **Sahifalash (Pagination):**
   - `count`, `previous`, `next` ga qarab `Oldingi` va `Keyingi` tugmalari.

---

## 3. Tekshiruv ro‘yxati (Checklist)

- [ ] `GET /api/v1/events/` dan kelgan `results` ro‘yxati kartochkalarda chiqmoqda.
- [ ] Qidiruv va filtrlar o‘zgarganda `page` `1` ga qaytib, yangi so‘rov ketmoqda.
- [ ] `capacity: null` holati xatosiz `"Cheklanmagan"` bo‘lib ko‘rinmoqda.
- [ ] `Oldingi` / `Keyingi` tugmalari `previous` va `next` ga qarab ishlaydi.
