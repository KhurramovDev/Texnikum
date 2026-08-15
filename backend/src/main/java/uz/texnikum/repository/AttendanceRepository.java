package uz.texnikum.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import uz.texnikum.model.Attendance;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByLessonIdAndDate(Long lessonId, LocalDate date);
    Optional<Attendance> findByLessonIdAndStudentIdAndDate(Long lessonId, Long studentId, LocalDate date);
    List<Attendance> findByStudentId(Long studentId);

    @Query("SELECT a FROM Attendance a WHERE (:groupId IS NULL OR a.lesson.teacherAssignment.group.id = :groupId) " +
           "AND (:subjectId IS NULL OR a.lesson.teacherAssignment.subject.id = :subjectId) " +
           "AND (:fromDate IS NULL OR a.date >= :fromDate) " +
           "AND (:toDate IS NULL OR a.date <= :toDate)")
    List<Attendance> findReport(@Param("groupId") Long groupId,
                                @Param("subjectId") Long subjectId,
                                @Param("fromDate") LocalDate fromDate,
                                @Param("toDate") LocalDate toDate);

    @Query("SELECT a FROM Attendance a WHERE a.lesson.teacherAssignment.teacher.id = :teacherId " +
           "AND (:groupId IS NULL OR a.lesson.teacherAssignment.group.id = :groupId) " +
           "AND (:subjectId IS NULL OR a.lesson.teacherAssignment.subject.id = :subjectId) " +
           "AND (:fromDate IS NULL OR a.date >= :fromDate) " +
           "AND (:toDate IS NULL OR a.date <= :toDate)")
    List<Attendance> findByTeacherFilters(@Param("teacherId") Long teacherId,
                                          @Param("groupId") Long groupId,
                                          @Param("subjectId") Long subjectId,
                                          @Param("fromDate") LocalDate fromDate,
                                          @Param("toDate") LocalDate toDate);
}
