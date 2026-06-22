package uz.texnikum.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import uz.texnikum.model.Teacher;
import java.util.List;

public interface TeacherRepository extends JpaRepository<Teacher, Long> {
    List<Teacher> findBySubjectContainingIgnoreCase(String subject);
    List<Teacher> findByOrderByFullNameAsc();
}
