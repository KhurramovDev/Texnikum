-- ========================================================================
-- TELEGRAM BOT UCHUN QO'SHIMCHA JADVALLAR
-- schema.sql ga qo'shiladi
-- ========================================================================

CREATE TABLE telegram_links (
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

CREATE TABLE link_codes (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(6) NOT NULL,
    user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
    application_id BIGINT REFERENCES applications(id) ON DELETE CASCADE,
    expires_at TIMESTAMP NOT NULL,
    used BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE INDEX idx_link_codes_code ON link_codes(code) WHERE used = false;

CREATE TABLE notifications (
    id BIGSERIAL PRIMARY KEY,
    telegram_link_id BIGINT NOT NULL REFERENCES telegram_links(id) ON DELETE CASCADE,
    type VARCHAR(30) NOT NULL,
    message_text TEXT NOT NULL,
    sent_at TIMESTAMP NOT NULL DEFAULT now(),
    status VARCHAR(20) NOT NULL DEFAULT 'SENT'
);

CREATE INDEX idx_notifications_link ON notifications(telegram_link_id);
