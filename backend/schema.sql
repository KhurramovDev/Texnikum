-- ============================================
-- Sho'rchi 3-son Texnikumi — Database Schema
-- PostgreSQL 15+
-- ============================================

-- Create database (run as superuser)
-- CREATE DATABASE texnikum;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id             BIGSERIAL PRIMARY KEY,
    full_name      VARCHAR(255) NOT NULL,
    email          VARCHAR(255) NOT NULL UNIQUE,
    password_hash  VARCHAR(255) NOT NULL,
    role           VARCHAR(20)  NOT NULL CHECK (role IN ('STUDENT', 'ADMIN', 'TEACHER')),
    phone          VARCHAR(30),
    created_at     TIMESTAMP DEFAULT NOW()
);

-- Students table
CREATE TABLE IF NOT EXISTS students (
    id               BIGSERIAL PRIMARY KEY,
    user_id          BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    student_code     VARCHAR(50) UNIQUE,
    group_name       VARCHAR(50),
    enrollment_year  INT,
    UNIQUE (user_id)
);

-- Programs table
CREATE TABLE IF NOT EXISTS programs (
    id                    BIGSERIAL PRIMARY KEY,
    name                  VARCHAR(255) NOT NULL,
    description           TEXT,
    duration              VARCHAR(50),
    subjects              TEXT,
    career_opportunities  TEXT,
    icon                  VARCHAR(10),
    student_count         INT DEFAULT 0,
    created_at            TIMESTAMP DEFAULT NOW()
);

-- Applications table (from public admission form)
CREATE TABLE IF NOT EXISTS applications (
    id           BIGSERIAL PRIMARY KEY,
    full_name    VARCHAR(255) NOT NULL,
    phone        VARCHAR(30)  NOT NULL,
    email        VARCHAR(255),
    program      VARCHAR(255) NOT NULL,
    gender       VARCHAR(20),
    status       VARCHAR(20) DEFAULT 'PENDING' CHECK (status IN ('PENDING','REVIEWED','ACCEPTED','REJECTED')),
    submitted_at TIMESTAMP DEFAULT NOW()
);

-- Subjects table
CREATE TABLE IF NOT EXISTS subjects (
    id          BIGSERIAL PRIMARY KEY,
    name        VARCHAR(255) NOT NULL,
    description TEXT,
    teacher     VARCHAR(255),
    credits     INT DEFAULT 3,
    program_id  BIGINT REFERENCES programs(id) ON DELETE SET NULL
);

-- Schedules table
CREATE TABLE IF NOT EXISTS schedules (
    id          BIGSERIAL PRIMARY KEY,
    student_id  BIGINT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    subject_id  BIGINT REFERENCES subjects(id) ON DELETE SET NULL,
    day_of_week VARCHAR(20),
    time_start  VARCHAR(10),
    time_end    VARCHAR(10),
    classroom   VARCHAR(50),
    teacher     VARCHAR(255)
);

-- Grades table
CREATE TABLE IF NOT EXISTS grades (
    id          BIGSERIAL PRIMARY KEY,
    student_id  BIGINT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    subject_id  BIGINT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    value       NUMERIC(5,2),
    grade_type  VARCHAR(20) CHECK (grade_type IN ('CURRENT','MIDTERM','FINAL')),
    graded_at   DATE DEFAULT CURRENT_DATE
);

-- Announcements table
CREATE TABLE IF NOT EXISTS announcements (
    id           BIGSERIAL PRIMARY KEY,
    title        VARCHAR(500) NOT NULL,
    body         TEXT NOT NULL,
    image_url    VARCHAR(1000),
    is_public    BOOLEAN DEFAULT TRUE,
    category     VARCHAR(100),
    published_at TIMESTAMP DEFAULT NOW()
);

-- Leaders table (rahbariyat)
CREATE TABLE IF NOT EXISTS leaders (
    id          BIGSERIAL PRIMARY KEY,
    full_name   VARCHAR(255) NOT NULL,
    role        VARCHAR(255),
    phone       VARCHAR(30),
    email       VARCHAR(255),
    subject     VARCHAR(255),
    bio         TEXT,
    photo_url   VARCHAR(1000),
    sort_order  INT DEFAULT 99
);

-- Teachers table (o'qituvchilar)
CREATE TABLE IF NOT EXISTS teachers (
    id               BIGSERIAL PRIMARY KEY,
    user_id          BIGINT REFERENCES users(id) ON DELETE SET NULL,
    full_name        VARCHAR(255) NOT NULL,
    position         VARCHAR(255),
    subject          VARCHAR(255),
    experience       VARCHAR(50),
    education        VARCHAR(100),
    category         VARCHAR(100),
    phone            VARCHAR(30),
    email            VARCHAR(255),
    bio              TEXT,
    photo_url        VARCHAR(1000),
    status           VARCHAR(20) DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'INACTIVE')),
    teacher_type     VARCHAR(30) DEFAULT 'BOSHQA',
    telegram_chat_id VARCHAR(100)
);

-- Groups table (guruhlar)
CREATE TABLE IF NOT EXISTS groups (
    id             BIGSERIAL PRIMARY KEY,
    name           VARCHAR(100) NOT NULL UNIQUE,
    specialty      VARCHAR(255),
    course         INT DEFAULT 1,
    academic_year  VARCHAR(20),
    status         VARCHAR(20) DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE','ARCHIVED')),
    created_at     TIMESTAMP DEFAULT NOW()
);

-- Group Students table (guruh-talaba bog'lanishi)
CREATE TABLE IF NOT EXISTS group_students (
    id         BIGSERIAL PRIMARY KEY,
    group_id   BIGINT NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
    student_id BIGINT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    joined_at  TIMESTAMP DEFAULT NOW(),
    UNIQUE (group_id, student_id)
);

-- Teacher Assignments table (o'qituvchi biriktirmalari)
CREATE TABLE IF NOT EXISTS teacher_assignments (
    id             BIGSERIAL PRIMARY KEY,
    teacher_id     BIGINT NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
    subject_id     BIGINT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    group_id       BIGINT NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
    academic_year  VARCHAR(20) NOT NULL,
    semester       INT NOT NULL DEFAULT 1,
    hours_per_week INT DEFAULT 2,
    UNIQUE (teacher_id, subject_id, group_id, academic_year, semester)
);

-- Lessons table (dars jadvali)
CREATE TABLE IF NOT EXISTS lessons (
    id                    BIGSERIAL PRIMARY KEY,
    teacher_assignment_id BIGINT NOT NULL REFERENCES teacher_assignments(id) ON DELETE CASCADE,
    day_of_week           VARCHAR(20) NOT NULL,
    start_time            VARCHAR(10) NOT NULL,
    end_time              VARCHAR(10) NOT NULL,
    room                  VARCHAR(50),
    status                VARCHAR(20) DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE','CANCELLED'))
);

-- Attendance table (davomat)
CREATE TABLE IF NOT EXISTS attendance (
    id         BIGSERIAL PRIMARY KEY,
    lesson_id  BIGINT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    student_id BIGINT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    date       DATE NOT NULL,
    status     VARCHAR(20) NOT NULL CHECK (status IN ('PRESENT','ABSENT','LATE','EXCUSED')),
    marked_by  BIGINT REFERENCES users(id) ON DELETE SET NULL,
    marked_at  TIMESTAMP DEFAULT NOW(),
    UNIQUE (lesson_id, student_id, date)
);

-- Telegram Links table
CREATE TABLE IF NOT EXISTS telegram_links (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
    application_id BIGINT REFERENCES applications(id) ON DELETE CASCADE,
    telegram_chat_id VARCHAR(50) NOT NULL UNIQUE,
    telegram_username VARCHAR(100),
    linked_at TIMESTAMP NOT NULL DEFAULT now(),
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    CONSTRAINT chk_owner CHECK (
        (user_id IS NOT NULL AND application_id IS NULL) OR
        (user_id IS NULL AND application_id IS NOT NULL)
    )
);

-- Link Codes table
CREATE TABLE IF NOT EXISTS link_codes (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(6) NOT NULL,
    user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
    application_id BIGINT REFERENCES applications(id) ON DELETE CASCADE,
    expires_at TIMESTAMP NOT NULL,
    used BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP NOT NULL DEFAULT now()
);

-- Notifications table
CREATE TABLE IF NOT EXISTS notifications (
    id BIGSERIAL PRIMARY KEY,
    telegram_link_id BIGINT NOT NULL REFERENCES telegram_links(id) ON DELETE CASCADE,
    type VARCHAR(30) NOT NULL,
    message_text TEXT NOT NULL,
    sent_at TIMESTAMP NOT NULL DEFAULT now(),
    status VARCHAR(20) NOT NULL DEFAULT 'SENT'
);

-- Insert admin sample
INSERT INTO users (full_name, email, password_hash, role, phone)
VALUES ('Administrator', 'admin@texnikum.uz',
        '$2a$10$slYQmyNdgTY18LLjOB1E9.e0Qzg.4KL2mBJFrXzJ0BvE4YIOQ7Pm2', -- "admin123"
        'ADMIN', '+998752340001')
ON CONFLICT (email) DO NOTHING;

