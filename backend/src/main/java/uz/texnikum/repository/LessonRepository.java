package uz.texnikum.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import uz.texnikum.model.Lesson;
import java.util.List;

public interface LessonRepository extends JpaRepository<Lesson, Long> {
    List<Lesson> findByTeacherAssignmentId(Long teacherAssignmentId);
    
    @Query("SELECT l FROM Lesson l WHERE l.teacherAssignment.teacher.id = :teacherId")
    List<Lesson> findByTeacherId(@Param("teacherId") Long teacherId);

    @Query("SELECT l FROM Lesson l WHERE l.teacherAssignment.teacher.id = :teacherId AND UPPER(l.dayOfWeek) = UPPER(:dayOfWeek)")
    List<Lesson> findByTeacherIdAndDayOfWeek(@Param("teacherId") Long teacherId, @Param("dayOfWeek") String dayOfWeek);

    @Query("SELECT l FROM Lesson l WHERE l.teacherAssignment.group.id = :groupId")
    List<Lesson> findByGroupId(@Param("groupId") Long groupId);
}
