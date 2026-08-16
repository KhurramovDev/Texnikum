package uz.texnikum.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import uz.texnikum.model.Group;
import uz.texnikum.model.GroupStudent;
import uz.texnikum.model.Student;
import uz.texnikum.repository.GroupRepository;
import uz.texnikum.repository.GroupStudentRepository;
import uz.texnikum.repository.StudentRepository;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin/groups")
@RequiredArgsConstructor
public class AdminGroupController {

    private final GroupRepository groupRepository;
    private final GroupStudentRepository groupStudentRepository;
    private final StudentRepository studentRepository;

    @GetMapping
    public List<Group> getAllGroups() {
        return groupRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<?> createGroup(@RequestBody Group group) {
        if (groupRepository.findByName(group.getName()).isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Ushbu guruh nomi allaqachon mavjud"));
        }
        return ResponseEntity.ok(groupRepository.save(group));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Group> updateGroup(@PathVariable Long id, @RequestBody Group updated) {
        return groupRepository.findById(id).map(g -> {
            if (updated.getName() != null) g.setName(updated.getName());
            if (updated.getSpecialty() != null) g.setSpecialty(updated.getSpecialty());
            if (updated.getCourse() != null) g.setCourse(updated.getCourse());
            if (updated.getAcademicYear() != null) g.setAcademicYear(updated.getAcademicYear());
            if (updated.getStatus() != null) g.setStatus(updated.getStatus());
            return ResponseEntity.ok(groupRepository.save(g));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGroup(@PathVariable Long id) {
        if (!groupRepository.existsById(id)) return ResponseEntity.notFound().build();
        groupRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // ─── Group Students ──────────────────────────────────────
    @GetMapping("/{id}/students")
    public ResponseEntity<?> getGroupStudents(@PathVariable Long id) {
        if (!groupRepository.existsById(id)) return ResponseEntity.notFound().build();
        List<Student> students = groupStudentRepository.findByGroupId(id).stream()
                .map(GroupStudent::getStudent)
                .collect(Collectors.toList());
        return ResponseEntity.ok(students);
    }

    @PostMapping("/{id}/students")
    public ResponseEntity<?> addStudentToGroup(@PathVariable Long id, @RequestBody Map<String, Long> body) {
        Long studentId = body.get("studentId");
        if (studentId == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "studentId talab qilinadi"));
        }

        Group group = groupRepository.findById(id).orElse(null);
        Student student = studentRepository.findById(studentId).orElse(null);

        if (group == null || student == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "Guruh yoki talaba topilmadi"));
        }

        if (groupStudentRepository.existsByGroupIdAndStudentId(id, studentId)) {
            return ResponseEntity.badRequest().body(Map.of("message", "Talaba allaqachon ushbu guruhga biriktirilgan"));
        }

        GroupStudent gs = groupStudentRepository.save(GroupStudent.builder()
                .group(group)
                .student(student)
                .build());

        // Update student's groupName field for compatibility
        student.setGroupName(group.getName());
        studentRepository.save(student);

        return ResponseEntity.ok(gs);
    }

    @DeleteMapping("/{id}/students/{studentId}")
    public ResponseEntity<Void> removeStudentFromGroup(@PathVariable Long id, @PathVariable Long studentId) {
        if (!groupStudentRepository.existsByGroupIdAndStudentId(id, studentId)) {
            return ResponseEntity.notFound().build();
        }
        groupStudentRepository.findByGroupIdAndStudentId(id, studentId)
                .ifPresent(groupStudentRepository::delete);
        return ResponseEntity.noContent().build();
    }
}
