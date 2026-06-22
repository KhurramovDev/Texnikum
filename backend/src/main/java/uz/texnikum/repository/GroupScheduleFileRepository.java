package uz.texnikum.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import uz.texnikum.model.GroupScheduleFile;
import java.util.Optional;

public interface GroupScheduleFileRepository extends JpaRepository<GroupScheduleFile, Long> {
    Optional<GroupScheduleFile> findByGroupName(String groupName);
}
