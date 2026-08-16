package uz.texnikum.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import uz.texnikum.model.Inquiry;
import java.util.List;

public interface InquiryRepository extends JpaRepository<Inquiry, Long> {
    List<Inquiry> findByOrderByCreatedAtDesc();
    List<Inquiry> findByStatusOrderByCreatedAtDesc(String status);
    long countByStatus(String status);
}
