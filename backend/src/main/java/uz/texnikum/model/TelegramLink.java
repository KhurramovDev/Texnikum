package uz.texnikum.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "telegram_links")
@Data
public class TelegramLink {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Ro'yxatdan o'tgan foydalanuvchi uchun (student/teacher/admin)
    @Column(name = "user_id")
    private Long userId;

    // Ro'yxatdan o'tmagan abituriyent uchun
    @Column(name = "application_id")
    private Long applicationId;

    @Column(name = "telegram_chat_id", nullable = false, unique = true)
    private String telegramChatId;

    @Column(name = "telegram_username")
    private String telegramUsername;

    @Column(name = "first_name")
    private String firstName;

    @Column(name = "last_name")
    private String lastName;

    @Column(name = "phone")
    private String phone;

    @Column(name = "linked_at", nullable = false)
    private LocalDateTime linkedAt = LocalDateTime.now();

    @Enumerated(EnumType.STRING)
    private LinkStatus status = LinkStatus.ACTIVE;

    public enum LinkStatus {
        ACTIVE, UNLINKED
    }
}
