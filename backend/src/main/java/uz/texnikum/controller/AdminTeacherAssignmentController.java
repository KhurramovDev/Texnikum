package uz.texnikum.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import uz.texnikum.model.Group;
import uz.texnikum.model.Subject;
import uz.texnikum.model.Teacher;
import uz.texnikum.model.TeacherAssignment;
import uz.texnikum.repository.GroupRepository;
import uz.texnikum.repository.SubjectRepository;
import uz.texnikum.repository.TeacherAssignmentRepository;
import uz.texnikum.repository.TeacherRepository;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/teacher-assignments")
@RequiredArgsConstructor
public class AdminTeacherAssignmentController {

    private final TeacherAssignmentRepository teacherAssignmentRepository;
    private final TeacherRepository teacherRepository;
    private final SubjectRepository subjectRepository;
    private final GroupRepository groupRepository;

    @GetMapping
    public List<TeacherAssignment> getAll() {
        return teacherAssignmentRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Map<String, Object> body) {
        try {
            Long teacherId = Long.valueOf(body.get("teacherId").toString());
            Long subjectId = Long.valueOf(body.get("subjectId").toString());
            Long groupId   = Long.valueOf(body.get("groupId").toString());
            String academicYear = body.getOrDefault("academicYear", "2024-2025").toString();
            Integer semester   = Integer.valueOf(body.getOrDefault("semester", 1).toString());
            Integer hours      = Integer.valueOf(body.getOrDefault("hoursPerWeek", 2).toString());

            Teacher teacher = teacherRepository.findById(teacherId).orElse(null);
            Subject subject = subjectRepository.findById(subjectId).orElse(null);
            Group group     = groupRepository.findById(groupId).orElse(null);

            if (teacher == null || subject == null || group == null) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "O'qituvchi, fan yoki guruh topilmadi"));
            }

            TeacherAssignment assignment = teacherAssignmentRepository.save(
                    TeacherAssignment.builder()
                            .teacher(teacher)
                            .subject(subject)
                            .group(group)
                            .academicYear(academicYear)
                            .semester(semester)
                            .hoursPerWeek(hours)
                            .build()
            );

            return ResponseEntity.ok(assignment);

        } catch (org.springframework.dao.DataIntegrityViolationException e) {
            return ResponseEntity.status(409)
                    .body(Map.of("message",
                            "Bu o'qituvchi ushbu fan va guruh uchun allaqachon biriktirilgan! "
                            + "Boshqa semestr yoki o'quv yili tanlang."));
        } catch (Exception e) {
            return ResponseEntity.status(500)
                    .body(Map.of("message", "Xatolik: " + e.getMessage()));
        }
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!teacherAssignmentRepository.existsById(id)) return ResponseEntity.notFound().build();
        teacherAssignmentRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
