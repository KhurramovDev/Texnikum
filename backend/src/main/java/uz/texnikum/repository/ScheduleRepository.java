package uz.texnikum.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import uz.texnikum.model.Schedule;
import java.util.List;

public interface ScheduleRepository extends JpaRepository<Schedule, Long> {
    List<Schedule> findByStudentId(Long studentId);
    List<Schedule> findByGroupName(String groupName);
    List<Schedule> findByStudentIdOrGroupName(Long studentId, String groupName);
}
