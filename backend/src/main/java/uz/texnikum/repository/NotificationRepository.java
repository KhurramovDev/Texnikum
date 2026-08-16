package uz.texnikum.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import uz.texnikum.model.Notification;

import java.time.LocalDateTime;
import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    long countByStatus(Notification.NotificationStatus status);
    long countByStatusAndSentAtAfter(Notification.NotificationStatus status, LocalDateTime after);
    List<Notification> findByOrderBySentAtDesc();
}
