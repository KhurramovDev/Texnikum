package uz.texnikum.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "notifications")
@Data
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "telegram_link_id", nullable = false)
    private Long telegramLinkId;

    @Enumerated(EnumType.STRING)
    private NotificationType type;

    @Column(name = "message_text", nullable = false, columnDefinition = "TEXT")
    private String messageText;

    @Column(name = "sent_at", nullable = false)
    private LocalDateTime sentAt = LocalDateTime.now();

    @Enumerated(EnumType.STRING)
    private NotificationStatus status = NotificationStatus.SENT;

    public enum NotificationType {
        ATTENDANCE_ABSENT, GRADE_ADDED, ANNOUNCEMENT,
        APPLICATION_STATUS, SCHEDULE_CHANGE, ADMIN_BROADCAST
    }

    public enum NotificationStatus {
        SENT, FAILED
    }
}
