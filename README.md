# 🎓 Sho'rchi 3-son Texnikumi — To'liq Tizim Hujjati

> **Surxondaryo viloyati, Sho'rchi tumani** kasb-hunar ta'lim muassasasining to'liq raqamli boshqaruv tizimi.

---

## 📋 Mundarija

- [Loyiha haqida](#-loyiha-haqida)
- [Texnologiyalar steki](#-texnologiyalar-steki)
- [Tizim arxitekturasi](#-tizim-arxitekturasi)
- [Malumotlar bazasi tuzilmasi](#-malumotlar-bazasi-tuzilmasi)
- [Backend API funksiyalari](#-backend-api-funksiyalari)
- [Frontend sahifalar va imkoniyatlar](#-frontend-sahifalar-va-imkoniyatlar)
- [Xavfsizlik tizimi](#-xavfsizlik-tizimi)
- [Docker bilan ishga tushirish](#-docker-bilan-ishga-tushirish)
- [Muhit ozgaruvchilari](#-muhit-ozgaruvchilari)
- [Hal qilgan muammolar](#-hal-qilgan-muammolar)

---

## 📌 Loyiha haqida

Bu loyiha Sho'rchi 3-son Texnikumining **to'liq raqamlashtirilgan boshqaruv tizimi** bo'lib, uch asosiy qismdan iborat:

| Qism | Maqsad |
|------|--------|
| **Jamoatchilik sayti** | Abituriyentlar va ota-onalar uchun ma'lumot sahifalari |
| **Talaba portali** | Talabalar o'z ma'lumotlari, dars jadvali va baholarini ko'radi |
| **Admin paneli** | Ma'muriyat tizimni to'liq boshqaradi |

### Asosiy muammolar va yechimlari

| Muammo | Yechim |
|--------|--------|
| Hujjat topshirish uchun jismonan kelish kerak edi | Onlayn ariza tizimi (AdmissionPage) |
| Talabalar dars jadvali va baholarini qogozdan korardi | Shaxsiy elektron portal |
| Admin barcha malumotlarni Excel/Word da saqlardi | Markazlashgan admin panel |
| Tizimga ruxsatsiz kirish xavfi bor edi | JWT + BCrypt asosida xavfsizlik |
| Turli qurilmalardan foydalanish qiyinligi | Responsive React + Nginx bilan yechildi |
| Server sozlamalari murakkab edi | Docker Compose orqali bir buyruqda ishga tushirish |

---

## 🛠 Texnologiyalar steki

### Backend
| Texnologiya | Versiya | Maqsad |
|-------------|---------|--------|
| **Java** | 17+ | Asosiy dasturlash tili |
| **Spring Boot** | 3.x | REST API freymvorki |
| **Spring Security** | 6.x | Autentifikatsiya va avtorizatsiya |
| **Spring Data JPA** | — | Malumotlar bazasi ORM |
| **PostgreSQL** | 16 | Asosiy malumotlar bazasi |
| **Lombok** | — | Boilerplate kodni kamaytirish |
| **JWT (jjwt)** | — | Token asosida sessiya |
| **BCrypt** | — | Parol xashlash |

### Frontend
| Texnologiya | Versiya | Maqsad |
|-------------|---------|--------|
| **React** | 18 | UI freymvork |
| **Vite** | — | Build tool va dev server |
| **React Router** | v6 | Client-side routing |
| **Axios** | — | HTTP sorovlar |
| **Tailwind CSS** | 3.x | Utility-first styling |
| **Lucide React** | — | Ikonlar kutubxonasi |

### DevOps
| Texnologiya | Maqsad |
|-------------|--------|
| **Docker** | Konteynerizatsiya |
| **Docker Compose** | Kop xizmatli orkestrasiya |
| **Nginx** | Static fayl xizmati + reverse proxy |
| **PostgreSQL volumes** | Malumotlar saqlanishi |

---

## 🏗 Tizim arxitekturasi

```
┌─────────────────────────────────────────────────┐
│                  Internet / Browser              │
└─────────────────────┬───────────────────────────┘
                      │ :80
                      ▼
┌─────────────────────────────────────────────────┐
│           Nginx (texnikum_frontend)              │
│  - React SPA fayllarini taqdim etadi            │
│  - /api/* sorovlarini backendga yonaltiradi     │
└──────────────┬──────────────────────────────────┘
               │ /api/* → :8080
               ▼
┌─────────────────────────────────────────────────┐
│     Spring Boot Backend (texnikum_backend)       │
│  - REST API endpointlari                        │
│  - JWT autentifikatsiya                         │
│  - Biznes mantiq                                │
└──────────────┬──────────────────────────────────┘
               │ JDBC
               ▼
┌─────────────────────────────────────────────────┐
│       PostgreSQL 16 (texnikum_db)               │
│  - Malumotlar saqlash                           │
│  - pgdata Docker volume                         │
└─────────────────────────────────────────────────┘
               +
┌─────────────────────────────────────────────────┐
│       uploads_data (Docker volume)              │
│  - Rasm va PDF fayllar saqlash                  │
└─────────────────────────────────────────────────┘
```

Barcha xizmatlar `texnikum_net` Docker tarmogida ichki kommunikatsiya qiladi.

---

## 🗃 Malumotlar bazasi tuzilmasi

Tizimda **11 ta jadval** mavjud:

```
users (foydalanuvchilar)
  ├── id, full_name, email, password_hash
  ├── role: STUDENT | ADMIN
  └── phone, created_at

students (talabalar)
  ├── id, user_id → users.id (CASCADE DELETE)
  ├── student_code  (talaba ID raqami, UNIQUE)
  ├── group_name    (guruh nomi)
  └── enrollment_year (oquvga kirgan yil)

programs (yonalishlar)
  ├── id, name, description, duration
  ├── subjects, career_opportunities
  ├── icon (emoji), student_count
  └── created_at

applications (qabul arizalari)
  ├── id, full_name, phone, email, program, gender
  ├── status: PENDING | REVIEWED | ACCEPTED | REJECTED
  └── submitted_at

subjects (fanlar)
  ├── id, name, description, teacher, credits
  └── program_id → programs.id (SET NULL on delete)

schedules (dars jadvali)
  ├── id, student_id → students.id
  ├── subject_id → subjects.id
  ├── day_of_week, time_start, time_end
  ├── classroom, teacher
  └── group_name

grades (baholar)
  ├── id, student_id → students.id
  ├── subject_id → subjects.id
  ├── value (0-100 ball)
  ├── grade_type: CURRENT | MIDTERM | FINAL
  └── graded_at

announcements (elonglar)
  ├── id, title, body, image_url, category
  ├── is_public (jamoatchilik uchunmi?)
  └── published_at

teachers (oquvchilar)
  ├── id, full_name, position, subject
  ├── experience, education, category
  ├── phone, email, bio
  └── photo_url

leaders (rahbariyat)
  ├── id, full_name, role, phone, email
  ├── subject, bio, photo_url
  └── sort_order (tartib raqami)

group_schedule_files (guruh jadval fayllari)
  ├── id, group_name (UNIQUE)
  └── file_url (PDF jadval URL)
```

---

## 🔌 Backend API funksiyalari

### 1. Autentifikatsiya — `/api/auth`

| Method | Endpoint | Funksiya | Kimga |
|--------|----------|---------|-------|
| `POST` | `/api/auth/login` | Email + parol bilan kirish, JWT token qaytaradi | Hammaga |

**Nima qiladi:**
- Email va parolni qabul qiladi
- BCrypt orqali parolni tekshiradi
- Muvaffaqiyatli bo'lsa: JWT token + foydalanuvchi ma'lumotlari (id, fullName, email, role) qaytaradi
- Notogri parol: 401 xato va xabar qaytaradi

---

### 2. Qabul arizalari — `/api/admissions`

| Method | Endpoint | Funksiya | Kimga |
|--------|----------|---------|-------|
| `POST` | `/api/admissions` | Yangi qabul ariza yuborish | Hamma (autentifsiz) |
| `GET` | `/api/admissions` | Barcha arizalarni korish | Autentifikatsiyadan otganlar |

**Nima qiladi:**
- Abituriyentlar tizimga kirmay turib, ism, telefon, yonalish va jins kiritib ariza yuboradi
- Ariza `PENDING` holati bilan saqlanadi
- Admin keyinchalik holatni o'zgartirishi mumkin

---

### 3. E'lonlar — `/api/announcements`

| Method | Endpoint | Funksiya | Kimga |
|--------|----------|---------|-------|
| `GET` | `/api/announcements` | Faqat jamoatchilik e'lonlari (is_public=true) | Hamma |
| `GET` | `/api/portal/announcements` | Barcha elonglar | Talabalar |
| `GET` | `/api/admin/announcements` | Admin uchun barcha elonglar | Admin |
| `POST` | `/api/admin/announcements` | Yangi elon yaratish | Faqat Admin |
| `PUT` | `/api/admin/announcements/{id}` | Elongni yangilash | Faqat Admin |
| `DELETE` | `/api/admin/announcements/{id}` | Elongni o'chirish | Faqat Admin |

**Nima qiladi:**
- `is_public=true` elonglar saytda hamma ko'rishi mumkin
- `is_public=false` faqat portal orqali talabalar ko'radi
- Yangilanganda sarlavha, matn, rasm URL, kategoriya va is_public o'zgartiriladi

---

### 4. Yonalishlar (Dasturlar) — `/api/programs`

| Method | Endpoint | Funksiya | Kimga |
|--------|----------|---------|-------|
| `GET` | `/api/programs` | Barcha yonalishlar | Hamma |
| `GET` | `/api/programs/{id}` | Bitta yonalish tafsiloti | Hamma |
| `POST` | `/api/programs` | Yangi yonalish yaratish | Faqat Admin |
| `PUT` | `/api/programs/{id}` | Yonalishni yangilash | Faqat Admin |
| `DELETE` | `/api/programs/{id}` | Yonalishni ochirish | Faqat Admin |

**Nima qiladi:**
- Texnikumning barcha ta'lim yonalishlari boshqariladi
- Har birida: ism, tavsif, muddati, fanlar royxati, karyera imkoniyatlari, icon, talabalar soni

---

### 5. Oquvchilar — `/api/teachers`

| Method | Endpoint | Funksiya | Kimga |
|--------|----------|---------|-------|
| `GET` | `/api/teachers` | Barcha oquvchilar (ismi boyicha saralangan) | Hamma |
| `GET` | `/api/teachers/{id}` | Bitta oquvchi profili | Hamma |
| `POST` | `/api/teachers` | Yangi oquvchi qoshish | Faqat Admin |
| `PUT` | `/api/teachers/{id}` | Oquvchi malumotlarini yangilash | Faqat Admin |
| `DELETE` | `/api/teachers/{id}` | Oquvchini ochirish | Faqat Admin |

**Nima qiladi:**
- Oquvchilarning to'liq profili: ism, lavozim, fan, tajriba, ta'lim darajasi, kategoriya, telefon, email, bio, rasm URL
- Yangilanganda rasm URL faqat yangi qiymat bo'sh bo'lmasa o'zgartiriladi

---

### 6. Rahbariyat — `/api/leaders`

| Method | Endpoint | Funksiya | Kimga |
|--------|----------|---------|-------|
| `GET` | `/api/leaders` | Rahbariyat royxati (sort_order boyicha) | Hamma |
| `GET` | `/api/leaders/{id}` | Bitta rahbar profili | Hamma |
| `POST` | `/api/leaders` | Yangi rahbar qoshish | Faqat Admin |
| `PUT` | `/api/leaders/{id}` | Rahbar malumotlarini yangilash | Faqat Admin |
| `DELETE` | `/api/leaders/{id}` | Rahbarni ochirish | Faqat Admin |

**Nima qiladi:**
- Texnikum rahbariyati `sort_order` maydoni orqali tartibda ko'rsatiladi
- Direktor, muovinlar va boshqalar alohida `sort_order` bilan tartiblanadi

---

### 7. Fayl yuklash — `/api/files`

| Method | Endpoint | Funksiya | Kimga |
|--------|----------|---------|-------|
| `POST` | `/api/files/upload` | Rasm yoki PDF yuklash | Hamma (autentifsiz) |

**Nima qiladi:**
- `multipart/form-data` formatida fayl qabul qiladi
- UUID asosida noyob fayl nomi yaratadi (asl nom + kengaytma)
- `/uploads/` papkasiga saqlaydi
- Fayl URL (`/uploads/uuid.ext`) qaytaradi
- Bu URL keyin oquvchi rasmi, elon rasmi yoki jadval PDF sifatida ishlatiladi

---

### 8. Admin Panel API — `/api/admin`

#### 8a. Metrikalar (Dashboard statistikasi)

| Method | Endpoint | Natija |
|--------|----------|--------|
| `GET` | `/api/admin/metrics` | totalStudents, totalApplications, pendingApplications, totalAnnouncements, totalPrograms, totalSubjects |

#### 8b. Arizalar boshqaruvi

| Method | Endpoint | Funksiya |
|--------|----------|---------|
| `GET` | `/api/admin/applications` | Barcha arizalar royxati |
| `PUT` | `/api/admin/applications/{id}/status` | Ariza holati: PENDING / REVIEWED / ACCEPTED / REJECTED |
| `DELETE` | `/api/admin/applications/{id}` | Arizani ochirish |

#### 8c. Talabalar boshqaruvi

| Method | Endpoint | Funksiya |
|--------|----------|---------|
| `GET` | `/api/admin/students` | Barcha talabalar royxati |
| `POST` | `/api/admin/students` | Yangi talaba — `users` + `students` jadvali birga yaratiladi |
| `PUT` | `/api/admin/students/{id}` | Talaba + uning User malumotlarini yangilash |
| `DELETE` | `/api/admin/students/{id}` | Talabani o'chirish (`students` va `users` birga o'chadi) |

> **Muhim:** Yangi talaba qo'shilganda default parol `student123` qo'yiladi. Email allaqachon mavjud bo'lsa, 400 xato qaytariladi.

#### 8d. Fanlar boshqaruvi

| Method | Endpoint | Funksiya |
|--------|----------|---------|
| `GET` | `/api/admin/subjects` | Barcha fanlar |
| `POST` | `/api/admin/subjects` | Yangi fan (ism, tavsif, oquvchi, kreditlar) |
| `PUT` | `/api/admin/subjects/{id}` | Fanni yangilash |
| `DELETE` | `/api/admin/subjects/{id}` | Fanni ochirish |

#### 8e. Dars jadvali boshqaruvi

| Method | Endpoint | Funksiya |
|--------|----------|---------|
| `GET` | `/api/admin/schedules` | Barcha jadval yozuvlari |
| `POST` | `/api/admin/schedules` | Yangi jadval yozuvi (student_id, subject_id, kun, vaqt, xona) |
| `DELETE` | `/api/admin/schedules/{id}` | Jadval yozuvini ochirish |

#### 8f. Guruh PDF jadvallari

| Method | Endpoint | Funksiya |
|--------|----------|---------|
| `GET` | `/api/admin/group-schedules` | Barcha guruh PDF fayllari |
| `POST` | `/api/admin/group-schedules` | Guruh uchun PDF URL saqlash (mavjud bo'lsa yangilanadi) |
| `DELETE` | `/api/admin/group-schedules/{id}` | Guruh faylini ochirish |

> **Nima qiladi:** Bir guruh uchun faqat bitta PDF jadval saqlanadi. Guruh nomi allaqachon mavjud bo'lsa, URL yangilanadi (upsert).

---

### 9. Talaba Portali — `/api/portal`

| Method | Endpoint | Funksiya |
|--------|----------|---------|
| `GET` | `/api/portal/me` | Joriy talabaning to'liq profili |
| `GET` | `/api/portal/grades` | Talabaning o'z baholari |
| `GET` | `/api/portal/schedule` | Talabaning dars jadvali (ID yoki guruh nomi boyicha) |
| `GET` | `/api/portal/schedule-file` | Talabaning guruhiga tegishli PDF jadval |
| `GET` | `/api/portal/announcements` | Barcha elonglar (jamoatchilik + ichki) |

**Qanday ishlaydi:** JWT token'dagi emaildan `users` jadvali orqali talaba topiladi. Barcha so'rovlar faqat shu talabaga tegishli ma'lumot qaytaradi — boshqa talabalarning ma'lumoti ko'rinmaydi.

---

## 🖥 Frontend sahifalar va imkoniyatlar

### Jamoatchilik Sahifalari (Login talab etilmaydi)

#### `/` — Bosh sahifa
**Nima ko'rsatadi:**
- Hero banner (slogan + qabul tugmasi)
- Ta'lim yonalishlari kartochkalari (6 ta: AT, Iqtisodiyot, Qurilish, Elektr, Avto, Tibbiyot)
- Statistika: bitiruvchilar soni, oquvchilar soni, hamkorlar soni
- Hamkor tashkilotlar karuseli (Surxondaryo hokimligi, OzbekneftGaz, IT Park va b.)
- Manzil va qabul banneri

**Xususiyatlari:**
- Ko'p tilli interfeys: O'zbek va Rus tillarida (`uz` / `ru` toggle)
- API'dan real yangiliklarni yuklab ko'rsatadi

---

#### `/about` — Texnikum haqida
**Nima ko'rsatadi:**
- Tarixi, missiyasi, qadriyatlari
- Rahbariyat profillari (`/api/leaders` dan dinamik yuklanadi)
- Statistik ko'rsatkichlar paneli

---

#### `/programs` — Yonalishlar
- Barcha ta'lim yonalishlari kartochkalari
- Filtr imkoniyati
- Har birida: muddati, talabalar soni, tasvirlangan ikonka

---

#### `/programs/:id` — Yonalish tafsiloti
- To'liq tavsif va oquv rejasi
- Karyera imkoniyatlari royxati
- "Ariza topshirish" tugmasi

---

#### `/admission` — Qabul bolimi
**Nima qiladi:**
- **2 bosqichli ariza:**
  1. Shaxsiy ma'lumotlar: ism, telefon, jins, yonalish, viloyat, tuman, maktab
  2. Hujjatlar yuklash: attestat rasmi, ID karta rasmi (fayl yuklash API orqali)
- Talab etiladigan hujjatlar royxati (belgichalari bilan)
- Qabul muddatlari va kvota haqida ma'lumot
- Ko'p beriladigan savollar (FAQ) bo'limi
- Muvaffaqiyatli yuborilgandan keyin tasdiqlash ekrani
- **Ko'p tilli**: O'zbek va Rus tillarida to'liq tarjima

---

#### `/news` — Yangiliklar va E'lonlar
- Jamoatchilik e'lonlari (`/api/announcements` dan yuklanadi)
- Kategoriya boyicha filtr
- Matnli qidiruv
- Kard ko'rinishidagi dizayn

---

#### `/teachers` — Oquvchilar
- Barcha oquvchilar profillari (`/api/teachers` dan)
- Foto, ism, fan, tajriba
- Qidiruv va filtr

---

#### `/contact` — Boglanish
- Telefon, email, manzil
- Google Maps embed
- Murojaat shakli

---

#### `/login` — Tizimga kirish
- Email va parol shakli
- Muvaffaqiyatli kirganda JWT token `localStorage`ga saqlanadi
- Role boyicha avtomatik yo'naltirish: `ADMIN` → `/admin`, `STUDENT` → `/portal/dashboard`

---

### Talaba Portali (JWT autentifikatsiya talab etiladi)

#### `/portal/dashboard` — Bosh panel
- Talaba profili kartasi (ism, guruh, oquvga kirgan yil)
- Bugungi dars jadvali
- Oxirgi baholar xilobi
- Tezkor havolalar (jadval, fanlar, elonglar)

#### `/portal/schedule` — Dars jadvali
- Haftalik jadval (kun boyicha guruhlangan)
- Har bir dars: fan, oquvchi, xona raqami, boshlash va tugash vaqti
- Guruh PDF jadvalini yuklab olish tugmasi (`/api/portal/schedule-file`)

#### `/portal/subjects` — Fanlar
- Talabaning barcha fanlari royxati
- Har bir fan: nomi, oquvchi, kreditlar soni, tavsif

#### `/portal/announcements` — E'lonlar
- Barcha elonglar (jamoatchilik va ichki)
- Kategoriya filtri
- Sana boyicha tartib

#### `/portal/profile` — Profil
- Shaxsiy ma'lumotlar: ism, email, telefon
- Talaba ID va guruh nomi
- Oquvga kirgan yil

---

### Admin Paneli (Faqat ADMIN roli)

#### `/admin` — Admin bosh panel
**Ko'rsatadi:**
- **Real-time 4 ta statistika kartochkasi:**
  - Jami talabalar soni
  - Yangi (PENDING) arizalar
  - Faol yonalishlar
  - Jami elonglar
- Oxirgi 5 ta ariza jadvali (holat badge'lari bilan)
- Tezkor havolalar: Elon qoshish, Talaba qoshish, Arizalar
- Tizim holati indikatorlari

#### `/admin/applications` — Arizalar boshqaruvi
- Barcha qabul arizalari jadvali
- Holat filtri: PENDING / REVIEWED / ACCEPTED / REJECTED
- Matnli qidiruv (ism yoki yonalish boyicha)
- Har bir ariza uchun: holatni o'zgartirish, o'chirish
- Ariza tafsilotlari modali

#### `/admin/students` — Talabalar boshqaruvi
- Barcha talabalar jadvali
- **Yangi talaba qoshish** modali:
  - Ism, email, parol (default: student123)
  - Telefon, talaba kodi, guruh, oquv yili
- Mavjud talabani tahrirlash modali
- Talabani tizimdan o'chirish (users + students birga)
- Qidiruv va filtr imkoniyati

#### `/admin/announcements` — E'lonlar boshqaruvi
- Elonglar royxati
- **Yangi elon yaratish** modali:
  - Sarlavha va matn
  - Rasm yuklash (fayl yuklash API orqali)
  - Kategoriya tanlash
  - `is_public` toggle — saytda ko'rinadimi?
- Tahrirlash va ochirish

#### `/admin/programs` — Yonalishlar boshqaruvi
- Yonalishlar kartochkalari
- Yaratish, tahrirlash, ochirish
- Har birida: ism, tavsif, muddat, fanlar, karyera, icon, talabalar soni

#### `/admin/subjects` — Fanlar boshqaruvi
- Fanlar jadvali
- Yaratish: ism, tavsif, oquvchi, kreditlar, yonalish boglash
- Tahrirlash va ochirish

#### `/admin/schedule` — Dars jadvali boshqaruvi
- Jadval yozuvlari jadvali
- **Guruh PDF jadvali yuklash** (groupName + fileUrl)
- Jadval yozuvlarini ochirish

#### `/admin/teachers` — Oquvchilar boshqaruvi
- Oquvchilar jadvali
- Yangi oquvchi qoshish (to'liq profil + rasm yuklash)
- Oquvchi malumotlarini yangilash
- Oquvchini ochirish

---

## 🔐 Xavfsizlik tizimi

### Autentifikatsiya jarayoni

```
1. Foydalanuvchi → POST /api/auth/login (email + parol)
2. Spring Security → BCrypt parolni tekshiradi
3. Muvaffaqiyatli → JWT token yaratiladi (email + role, 24 soat)
4. Frontend → token'ni localStorage'ga saqlaydi
5. Har bir keyingi sorov → Authorization: Bearer <token>
6. JwtFilter → har sorovda token'ni tekshiradi
7. 401 bo'lsa → localStorage tozalanib /login ga yo'naltiriladi
```

### Ruxsat darajalari (SecurityConfig.java)

| Endpoint | Ruxsat darajasi |
|----------|-----------------|
| `POST /api/auth/login` | Hamma |
| `GET /api/programs/**` | Hamma |
| `GET /api/announcements` | Hamma |
| `POST /api/admissions` | Hamma |
| `POST /api/files/upload` | Hamma |
| `GET /uploads/**` | Hamma |
| `GET /api/teachers/**` | Hamma |
| `GET /api/leaders/**` | Hamma |
| `POST/PUT/DELETE /api/teachers/**` | Faqat ADMIN |
| `POST/PUT/DELETE /api/leaders/**` | Faqat ADMIN |
| `/api/admin/**` | Faqat ADMIN |
| `POST/PUT/DELETE /api/programs/**` | Faqat ADMIN |
| `/api/portal/**` | Autentifikatsiyadan otganlar |

### Qoshimcha himoya choralari

| Chora | Maqsad |
|-------|--------|
| **CSRF o'chirilgan** | Stateless JWT tufayli kerak emas |
| **Content Security Policy** | XSS hujumlaridan himoya |
| **X-Frame-Options: DENY** | Clickjacking hujumidan himoya |
| **HSTS (1 yil)** | Faqat HTTPS orqali ulanish |
| **CORS cheklov** | Faqat belgilangan domendan sorovlar |
| **BCrypt (10 round)** | Parollar xashlangan, JSON'da ko'rinmaydi |
| **@JsonIgnore** | `passwordHash` hech qachon APIda qaytmaydi |

### Frontend xavfsizlik

- **ProtectedRoute**: Token yo'q bo'lsa `/login` ga yo'naltiradi
- **AdminRoute**: ADMIN emas bo'lsa `/portal/dashboard` ga yo'naltiradi
- **Axios interceptor**: Har sorovga JWT header qo'shadi; 401 bo'lsa logout qiladi

---

## 🐳 Docker bilan ishga tushirish

### Talablar
- Docker Desktop yoki Docker Engine + Docker Compose
- Ochiq portlar: `80` (frontend), `8080` (backend — ixtiyoriy)

### 1-qadam: Muhit faylini sozlash

```bash
cp .env.docker .env
```

`.env` faylini tahrirlang:

```env
POSTGRES_PASSWORD=kuchli_va_noyob_parol
APP_JWT_SECRET=kamida_64_belgili_tasodifiy_kalit_bu_yerga
APP_CORS_ALLOWED_ORIGINS=http://192.168.1.100
```

JWT secret yaratish uchun:
```bash
openssl rand -hex 32
```

### 2-qadam: Tizimni ishga tushirish

```bash
docker compose --env-file .env up -d --build
```

3 ta konteyner ishga tushadi:
- `texnikum_db` — PostgreSQL 16
- `texnikum_backend` — Spring Boot API
- `texnikum_frontend` — Nginx + React

### 3-qadam: Malumotlar bazasini to'ldirish

```bash
# Sxemani yaratish
docker exec -i texnikum_db psql -U postgres -d texnikum < backend/schema.sql

# Namunaviy malumotlar
docker exec -i texnikum_db psql -U postgres -d texnikum < seed_data.sql
```

Windows PowerShell skripti orqali:
```powershell
.\create_db.ps1
```

### 4-qadam: Tekshirish

```bash
docker compose ps              # Konteynerlar holati
docker compose logs backend -f # Backend loglari
docker compose logs frontend   # Frontend loglari
```

### Tizimni to'xtatish

```bash
docker compose down         # Konteynerlarni to'xtatish (malumotlar saqlanadi)
docker compose down -v      # Volume'larni ham o'chirish (malumotlar yo'qoladi!)
```

### Default kirish (seed_data.sql dan)

| Rol | Email | Parol |
|-----|-------|-------|
| Admin | `admin@texnikum.uz` | `admin123` |
| Talaba | `asilbek@texnikum.uz` | `student123` |

---

## ⚙️ Muhit ozgaruvchilari

### Backend (docker-compose.yml orqali)

| Ozgaruvchi | Tavsif | Majburiy |
|------------|--------|---------|
| `POSTGRES_DB` | DB nomi (default: `texnikum`) | Yo'q |
| `POSTGRES_USER` | PostgreSQL user (default: `postgres`) | Yo'q |
| `POSTGRES_PASSWORD` | PostgreSQL paroli | **Ha** |
| `APP_JWT_SECRET` | JWT imzolash uchun kalit (64+ belgi) | **Ha** |
| `APP_CORS_ALLOWED_ORIGINS` | Ruxsat etilgan domen (`http://192.168.1.x`) | **Ha** |
| `JPA_DDL_AUTO` | Hibernate DDL (default: `update`) | Yo'q |
| `APP_UPLOAD_DIR` | Fayl saqlash joyi (default: `/app/uploads`) | Yo'q |

### Frontend (Vite build vaqtida)

| Ozgaruvchi | Tavsif |
|------------|--------|
| `VITE_API_BASE_URL` | API URL — Docker'da `/api`, local'da `http://localhost:8080/api` |
| `VITE_API_ORIGIN` | Rasm va fayllar uchun URL — masalan `http://localhost:8080` |

---

## 🚀 Local development (Docker'siz)

### Backend

```bash
cd backend
# src/main/resources/application.properties ni o'zgartiring
./mvnw spring-boot:run
# yoki:
mvn spring-boot:run
```

API: `http://localhost:8080`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

`frontend/.env` faylini yarating:
```
VITE_API_BASE_URL=http://localhost:8080/api
VITE_API_ORIGIN=http://localhost:8080
```

Frontend: `http://localhost:5173`

---

## ✅ Hal qilgan 8 ta asosiy muammo

### 1. Jismonan kelishni talab etuvchi qabul jarayoni
**Muammo:** Abituriyentlar ariza topshirish uchun texnikumga kelishi kerak edi — uzoq masofadagi talabalarga qiyin.
**Yechim:** `AdmissionPage` — 2 bosqichli onlayn forma: shaxsiy malumotlar + hujjat rasmlari yuklash. Ariza real vaqtda DBga tushadi.

### 2. Malumotlarni qogoz va Excel'da saqlash
**Muammo:** Talabalar, jadvallar, baholar Excel va qogozlarda saralanardi, qidirish qiyin.
**Yechim:** PostgreSQL malumotlar bazasi + admin panel — barcha malumot markazda, qidirish va filtr mavjud.

### 3. Talabalar oz malumotlarini kora olmaslik
**Muammo:** Talabalar dars jadvali, baholar va elonglarni faqat fizik stenddan korardi, ko'pincha eskirgan.
**Yechim:** Shaxsiy portal: `/portal/dashboard`, `/portal/schedule`, `/portal/grades` — real vaqtda.

### 4. Bir necha admin bir vaqtda ishlasa konflikt
**Muammo:** Bir vaqtda bir Excel faylni tahrirlash konflikti va yo'qotish xavfi.
**Yechim:** Markazlashgan REST API — o'zgarishlar darhol DBga tushadi, version konflikti yo'q.

### 5. Server sozlash murakkabligi
**Muammo:** Java, Node.js, PostgreSQL, Nginx alohida o'rnatish va sozlash — ko'p vaqt, xato ehtimoli yuqori.
**Yechim:** Docker Compose — bitta `docker compose up` buyrug'i bilan hamma narsa ishga tushadi.

### 6. Ruxsatsiz kirish xavfi
**Muammo:** Hech qanday autentifikatsiya tizimi yo'q edi, istalgan kishi admin ma'lumotlarini o'zgartirishi mumkin.
**Yechim:** JWT + BCrypt + role-based access control (STUDENT/ADMIN) — har bir endpoint himoyalangan.

### 7. Turli qurilmalar muammosi
**Muammo:** Avvalgi tizim faqat kompyuter ekranida to'g'ri ko'rinardi.
**Yechim:** Tailwind CSS responsive dizayn — 375px dan 1440px+ ekranlarda to'g'ri ishlaydi.

### 8. Rasm va fayllarni saqlash tartibsizligi
**Muammo:** O'qituvchi rasmlari va jadval PDF'lari turli joylarda saqlanib, yo'qolib ketardi.
**Yechim:** `FileUploadController` — fayllar UUID nom bilan `uploads/` papkasiga saqlanadi, Docker volume orqali server o'chirilsa ham saqlanadi.

---

## 📁 Loyiha tuzilmasi

```
3-son/
├── backend/                              # Spring Boot backend
│   ├── src/main/java/uz/texnikum/
│   │   ├── controller/                   # 9 ta REST controller
│   │   │   ├── AdminController.java      # /api/admin/* barcha boshqaruv
│   │   │   ├── AdmissionController.java  # /api/admissions qabul
│   │   │   ├── AnnouncementController.java # E'lonlar
│   │   │   ├── AuthController.java       # Login, JWT
│   │   │   ├── FileUploadController.java # Fayl yuklash
│   │   │   ├── LeaderController.java     # Rahbariyat
│   │   │   ├── PortalController.java     # /api/portal/* talaba portali
│   │   │   ├── ProgramController.java    # Yonalishlar
│   │   │   └── TeacherController.java    # Oquvchilar
│   │   ├── model/                        # 11 ta JPA Entity
│   │   │   ├── User.java, Student.java   # Foydalanuvchi va talaba
│   │   │   ├── Program.java, Subject.java # Yonalish va fanlar
│   │   │   ├── Schedule.java, Grade.java  # Jadval va baholar
│   │   │   ├── Announcement.java         # E'lonlar
│   │   │   ├── Teacher.java, Leader.java  # Oquvchi va rahbar
│   │   │   ├── Application.java          # Ariza
│   │   │   └── GroupScheduleFile.java    # Guruh PDF jadvali
│   │   ├── repository/                   # Spring Data JPA repositorylar
│   │   ├── security/                     # Xavfsizlik
│   │   │   ├── JwtUtil.java              # Token yaratish/tekshirish
│   │   │   ├── JwtFilter.java            # Har so'rovda token tekshirish
│   │   │   ├── SecurityConfig.java       # Ruxsat qoidalari, CORS
│   │   │   └── CustomUserDetailsService.java
│   │   └── config/                       # Qoshimcha konfiguratsiyalar
│   ├── schema.sql                        # DB jadval sxemasi (PostgreSQL)
│   └── Dockerfile                        # Multi-stage build (Maven + JRE)
│
├── frontend/                             # React + Vite frontend
│   ├── src/
│   │   ├── api/
│   │   │   └── client.js                 # Axios instance + JWT interceptor
│   │   ├── lib/
│   │   │   └── url.js                    # mediaUrl() yordamchi funksiya
│   │   ├── context/
│   │   │   ├── AuthContext.jsx           # Login holati, token, logout
│   │   │   └── ThemeContext.jsx          # Mavzu (dark/light)
│   │   ├── components/
│   │   │   ├── Header.jsx                # Navigatsiya (kop tilli)
│   │   │   ├── Footer.jsx                # Pastki qism
│   │   │   ├── Carousel.jsx              # Slayder komponenti
│   │   │   ├── ProtectedRoute.jsx        # Autentifikatsiya himoyasi
│   │   │   └── AdminRoute.jsx            # Admin roli tekshiruvi
│   │   ├── layouts/
│   │   │   ├── PublicLayout.jsx          # Header + Footer bilan jamoatchilik
│   │   │   ├── PortalLayout.jsx          # Talaba portal layout
│   │   │   └── AdminLayout.jsx           # Admin panel layout
│   │   └── pages/
│   │       ├── public/                   # 9 ta jamoatchilik sahifasi
│   │       │   ├── HomePage.jsx
│   │       │   ├── AboutPage.jsx
│   │       │   ├── ProgramsPage.jsx
│   │       │   ├── ProgramDetailPage.jsx
│   │       │   ├── AdmissionPage.jsx
│   │       │   ├── NewsPage.jsx
│   │       │   ├── TeachersPage.jsx
│   │       │   ├── ContactPage.jsx
│   │       │   └── LoginPage.jsx
│   │       └── portal/                   # 14 ta portal/admin sahifasi
│   │           ├── DashboardPage.jsx
│   │           ├── SchedulePage.jsx
│   │           ├── SubjectsPage.jsx
│   │           ├── GradesPage.jsx
│   │           ├── AnnouncementsPage.jsx
│   │           ├── ProfilePage.jsx
│   │           ├── AdminDashboardPage.jsx
│   │           ├── AdminApplicationsPage.jsx
│   │           ├── AdminStudentsPage.jsx
│   │           ├── AdminAnnouncementsPage.jsx
│   │           ├── AdminProgramsPage.jsx
│   │           ├── AdminSubjectsPage.jsx
│   │           ├── AdminSchedulePage.jsx
│   │           └── AdminTeachersPage.jsx
│   ├── nginx.conf                        # Nginx konfiguratsiyasi (SPA + proxy)
│   └── Dockerfile                        # Multi-stage (Node build + Nginx serve)
│
├── docker-compose.yml                    # 3 servis: db, backend, frontend
├── .env.docker                           # Muhit ozgaruvchilari namunasi
├── seed_data.sql                         # Namunaviy malumotlar
├── create_db.ps1                         # Windows PowerShell skripti
└── extract.ps1                           # Yordamchi skript
```

---

## 🎨 Dizayn tizimi

| Element | Qiymat |
|---------|--------|
| **Asosiy rang** | `#1e3a5f` (to'q moviy) |
| **Accent rang** | `#f59e0b` (amber/sariq) |
| **Shrift** | Inter (Google Fonts) |
| **Radius** | `rounded-[2.5rem]` (yumshoq burchaklar) |
| **Animatsiyalar** | `animate-in fade-in duration-500`, hover scale |
| **Responsive** | Mobile-first, 375px → 1440px+ |
| **Til** | O'zbek + Rus (inline translation obyektlari) |

---

## 📞 Loyiha ma'lumotlari

- **Texnikum manzili:** Surxondaryo viloyati, Sho'rchi tumani
- **Tizim nomi:** Sho'rchi 3-son Texnikumi raqamli platformasi
- **Versiya:** 1.0.0
- **Backend:** Java 17 + Spring Boot 3 + PostgreSQL 16
- **Frontend:** React 18 + Vite + Tailwind CSS 3
- **Deployment:** Docker Compose (3 konteyner)

---

*Ushbu README fayl tizimning barcha funksiyalari, API endpointlari, frontend sahifalari, xavfsizlik tizimi va texnik tafsilotlarini to'liq aks ettiradi.*

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite + Tailwind CSS v3 |
| Backend | Java 17 + Spring Boot 3.2 |
| Database | PostgreSQL 15 |
| Auth | JWT (JJWT 0.12) + BCrypt |

---

## Project Structure

```
3-son/
├── frontend/       ← React + Vite + Tailwind
└── backend/        ← Spring Boot REST API
    ├── schema.sql  ← PostgreSQL schema
    └── src/
```

---

## Getting Started

### 1. Database Setup

Create the PostgreSQL database:

```sql
CREATE DATABASE texnikum;
```

Credentials (change in `application.properties` if needed):
- Host: `localhost:5432`
- Database: `texnikum`
- Username: `postgres`
- Password: `postgres`

---

### 2. Backend (Spring Boot)

> **Requires:** Java 17+ and Maven 3.8+

```powershell
cd backend
mvn spring-boot:run
```

The API will start on **http://localhost:8080**

On first run, seed data is automatically loaded:

| Role | Email | Password |
|---|---|---|
| Admin | `admin@texnikum.uz` | `admin123` |
| Student | `asilbek@texnikum.uz` | `student123` |

---

### 3. Frontend (React + Vite)

```powershell
cd frontend
npm install
npm run dev
```

Frontend runs on **http://localhost:5173**

---

## API Endpoints

### Public (no auth required)
| Method | URL | Description |
|---|---|---|
| POST | `/api/auth/login` | Login → returns JWT |
| GET | `/api/programs` | All programs |
| GET | `/api/programs/{id}` | Program detail |
| POST | `/api/admissions` | Submit application form |
| GET | `/api/announcements` | Public announcements |

### Portal (JWT required — Bearer token)
| Method | URL | Description |
|---|---|---|
| GET | `/api/portal/me` | Current student info |
| GET | `/api/portal/grades` | Student grades |
| GET | `/api/portal/schedule` | Student schedule |
| GET | `/api/portal/announcements` | All announcements |

### Admin (JWT + ADMIN role)
| Method | URL | Description |
|---|---|---|
| POST | `/api/programs` | Create program |
| PUT | `/api/programs/{id}` | Update program |
| DELETE | `/api/programs/{id}` | Delete program |
| GET | `/api/admissions` | All applications |
| POST | `/api/admin/announcements` | Create announcement |

---

## Frontend Pages

### Public
| Route | Page |
|---|---|
| `/` | Home — Hero, programs preview, news, stats |
| `/about` | About — Overview, mission, leadership, partners |
| `/programs` | Programs grid |
| `/programs/:id` | Program detail + apply CTA |
| `/admission` | Admission rules + online application form |
| `/news` | News with category filter |
| `/contact` | Contact info + map + form |
| `/login` | JWT login form |

### Student Portal (protected)
| Route | Page |
|---|---|
| `/portal/dashboard` | Dashboard — schedule preview, announcements |
| `/portal/schedule` | Weekly timetable grid |
| `/portal/subjects` | Subjects with progress bars |
| `/portal/grades` | Grades table + GPA |
| `/portal/announcements` | Internal announcements |
| `/portal/profile` | Student info + change password |

---

## Security

- JWT tokens stored in `localStorage`
- Axios interceptor attaches `Bearer` token to every request
- 401 response redirects to `/login` automatically
- Spring Security protects `/api/portal/**` and `/api/admin/**`
- BCrypt password hashing

---

## Design

- **Primary color:** `#1e3a5f` (deep navy blue)
- **Font:** Inter (Google Fonts)
- **Components:** Card, badge, btn-primary, btn-outline (Tailwind utility classes)
- **Responsive:** Mobile-first, works on 375px → 1440px+
