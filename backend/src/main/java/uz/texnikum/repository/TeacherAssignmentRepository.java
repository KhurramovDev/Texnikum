package uz.texnikum.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import uz.texnikum.model.Group;
import uz.texnikum.model.TeacherAssignment;
import java.util.List;

public interface TeacherAssignmentRepository extends JpaRepository<TeacherAssignment, Long> {
    List<TeacherAssignment> findByTeacherId(Long teacherId);
    List<TeacherAssignment> findByGroupId(Long groupId);
    List<TeacherAssignment> findByTeacherIdAndAcademicYear(Long teacherId, String academicYear);

    @Query("SELECT DISTINCT ta.group FROM TeacherAssignment ta WHERE ta.teacher.id = :teacherId")
    List<Group> findDistinctGroupsByTeacherId(@Param("teacherId") Long teacherId);
}
