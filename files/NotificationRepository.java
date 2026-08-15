package uz.texnikum.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import uz.texnikum.model.Notification;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    long countByStatus(Notification.NotificationStatus status);
}
