package uz.texnikum.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import uz.texnikum.model.Announcement;
import java.util.List;

public interface AnnouncementRepository extends JpaRepository<Announcement, Long> {
    List<Announcement> findByIsPublicTrueOrderByPublishedAtDesc();
    List<Announcement> findAllByOrderByPublishedAtDesc();
}
