# Sho'rchi 3-son Texnikumi — Full Stack Platform

> Oliy ta'lim, fan va innovatsiyalar vazirligi tizimida faoliyat yurituvchi kasb-hunar ta'lim muassasasi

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
