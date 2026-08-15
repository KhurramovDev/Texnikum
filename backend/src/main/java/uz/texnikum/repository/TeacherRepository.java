package uz.texnikum.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import uz.texnikum.model.Teacher;
import java.util.List;
import java.util.Optional;

public interface TeacherRepository extends JpaRepository<Teacher, Long> {
    List<Teacher> findBySubjectContainingIgnoreCase(String subject);
    List<Teacher> findByOrderByFullNameAsc();

    @Query("SELECT t FROM Teacher t WHERE t.user.id = :userId")
    Optional<Teacher> findByUserId(@Param("userId") Long userId);

    Optional<Teacher> findByEmail(String email);
    Optional<Teacher> findByTelegramChatId(String telegramChatId);
    List<Teacher> findByPhoneContaining(String phone);
}

