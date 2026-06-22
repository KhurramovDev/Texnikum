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
    role           VARCHAR(20)  NOT NULL CHECK (role IN ('STUDENT', 'ADMIN')),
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

-- ============================================
-- Sample seed data (optional manual insert)
-- ============================================

-- Insert admin
INSERT INTO users (full_name, email, password_hash, role, phone)
VALUES ('Administrator', 'admin@texnikum.uz',
        '$2a$10$slYQmyNdgTY18LLjOB1E9.e0Qzg.4KL2mBJFrXzJ0BvE4YIOQ7Pm2', -- "admin123"
        'ADMIN', '+998752340001')
ON CONFLICT (email) DO NOTHING;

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
    id          BIGSERIAL PRIMARY KEY,
    full_name   VARCHAR(255) NOT NULL,
    position    VARCHAR(255),
    subject     VARCHAR(255),
    experience  VARCHAR(50),
    education   VARCHAR(100),
    category    VARCHAR(100),
    phone       VARCHAR(30),
    email       VARCHAR(255),
    bio         TEXT,
    photo_url   VARCHAR(1000)
);
