package uz.texnikum.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import uz.texnikum.model.Grade;
import uz.texnikum.model.Schedule;
import uz.texnikum.model.Student;
import uz.texnikum.model.User;
import uz.texnikum.repository.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/portal")
@RequiredArgsConstructor
public class PortalController {

    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final GradeRepository gradeRepository;
    private final ScheduleRepository scheduleRepository;
    private final GroupScheduleFileRepository groupScheduleFileRepository;

    private Student getStudent(Authentication auth) {
        String email = auth.getName();
        User user = userRepository.findByEmail(email).orElseThrow();
        return studentRepository.findByUserId(user.getId()).orElseThrow();
    }

    @GetMapping("/me")
    public Map<String, Object> getMe(Authentication auth) {
        String email = auth.getName();
        User user = userRepository.findByEmail(email).orElseThrow();
        Student student = studentRepository.findByUserId(user.getId()).orElse(null);
        return Map.of(
                "id", user.getId(),
                "fullName", user.getFullName(),
                "email", user.getEmail(),
                "phone", user.getPhone() != null ? user.getPhone() : "",
                "role", user.getRole().name(),
                "studentCode", student != null ? student.getStudentCode() : "",
                "group", student != null ? student.getGroupName() : "",
                "year", student != null ? student.getEnrollmentYear() : ""
        );
    }

    @GetMapping("/grades")
    public List<Grade> getGrades(Authentication auth) {
        Student student = getStudent(auth);
        return gradeRepository.findByStudentId(student.getId());
    }

    @GetMapping("/schedule")
    public List<Schedule> getSchedule(Authentication auth) {
        Student student = getStudent(auth);
        return scheduleRepository.findByStudentIdOrGroupName(student.getId(), student.getGroupName());
    }

    @GetMapping("/schedule-file")
    public ResponseEntity<?> getScheduleFile(Authentication auth) {
        Student student = getStudent(auth);
        return ResponseEntity.ok(groupScheduleFileRepository.findByGroupName(student.getGroupName())
                .orElse(null));
    }
}
