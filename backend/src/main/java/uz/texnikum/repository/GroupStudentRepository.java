package uz.texnikum.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import uz.texnikum.model.GroupStudent;
import java.util.List;
import java.util.Optional;

public interface GroupStudentRepository extends JpaRepository<GroupStudent, Long> {
    List<GroupStudent> findByGroupId(Long groupId);
    List<GroupStudent> findByStudentId(Long studentId);
    Optional<GroupStudent> findByGroupIdAndStudentId(Long groupId, Long studentId);
    boolean existsByGroupIdAndStudentId(Long groupId, Long studentId);
    void deleteByGroupIdAndStudentId(Long groupId, Long studentId);
}
