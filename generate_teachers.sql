DO $$
DECLARE
    r RECORD;
    new_user_id BIGINT;
    clean_name TEXT;
    email_addr TEXT;
    hashed_pwd TEXT := '$2a$10$xgGh8PwmPI0XuqBEzQMYcurL1DETGV.DhNDtWktwHL2fdITX/RtcK'; -- Standard password: admin123
BEGIN
    FOR r IN SELECT id, full_name, email, phone, position, subject FROM teachers 
             WHERE (subject IS NOT NULL AND subject != '') 
                OR (position ILIKE '%o%qituvchi%' OR position ILIKE '%usta%')
    LOOP
        -- Email generate if not set
        IF r.email IS NULL OR r.email = '' OR r.email NOT LIKE '%@%' THEN
            clean_name := lower(regexp_replace(replace(replace(r.full_name, '''', ''), '`', ''), '[^a-zA-Z0-9]+', '.', 'g'));
            clean_name := trim(both '.' from clean_name);
            email_addr := clean_name || '@texnikum.uz';
        ELSE
            email_addr := r.email;
        END IF;

        -- Check if user exists
        SELECT id INTO new_user_id FROM users WHERE email = email_addr;
        IF new_user_id IS NULL THEN
            INSERT INTO users (full_name, email, password_hash, role, phone)
            VALUES (r.full_name, email_addr, hashed_pwd, 'TEACHER', COALESCE(r.phone, ''))
            RETURNING id INTO new_user_id;
        ELSE
            UPDATE users SET role = 'TEACHER', full_name = r.full_name, password_hash = hashed_pwd WHERE id = new_user_id;
        END IF;

        -- Update teacher
        UPDATE teachers 
        SET teacher_type = 'FAN_OQITUVCHISI',
            email = email_addr,
            user_id = new_user_id
        WHERE id = r.id;
    END LOOP;
END $$;

SELECT t.id, t.full_name, t.subject, t.email, t.teacher_type, u.role, u.id as user_id 
FROM teachers t 
JOIN users u ON t.user_id = u.id 
ORDER BY t.id;
