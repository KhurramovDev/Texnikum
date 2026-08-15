package uz.texnikum.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import uz.texnikum.model.Lesson;
import uz.texnikum.model.TeacherAssignment;
import uz.texnikum.repository.LessonRepository;
import uz.texnikum.repository.TeacherAssignmentRepository;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/lessons")
@RequiredArgsConstructor
public class AdminLessonController {

    private final LessonRepository lessonRepository;
    private final TeacherAssignmentRepository teacherAssignmentRepository;

    @GetMapping
    public List<Lesson> getAll() {
        return lessonRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Map<String, Object> body) {
        Long teacherAssignmentId = Long.valueOf(body.get("teacherAssignmentId").toString());
        String dayOfWeek = body.get("dayOfWeek").toString();
        String startTime = body.get("startTime").toString();
        String endTime   = body.get("endTime").toString();
        String room      = body.getOrDefault("room", "").toString();

        TeacherAssignment assignment = teacherAssignmentRepository.findById(teacherAssignmentId).orElse(null);
        if (assignment == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "O'qituvchi biriktirmasi topilmadi"));
        }

        Lesson lesson = lessonRepository.save(Lesson.builder()
                .teacherAssignment(assignment)
                .dayOfWeek(dayOfWeek)
                .startTime(startTime)
                .endTime(endTime)
                .room(room)
                .status("ACTIVE")
                .build());

        return ResponseEntity.ok(lesson);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!lessonRepository.existsById(id)) return ResponseEntity.notFound().build();
        lessonRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
