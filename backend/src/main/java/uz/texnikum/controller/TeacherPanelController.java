package uz.texnikum.controller;

import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import uz.texnikum.model.*;
import uz.texnikum.repository.*;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/teacher")
@RequiredArgsConstructor
public class TeacherPanelController {

    private final UserRepository userRepository;
    private final TeacherRepository teacherRepository;
    private final TeacherAssignmentRepository teacherAssignmentRepository;
    private final LessonRepository lessonRepository;
    private final GroupStudentRepository groupStudentRepository;
    private final AttendanceRepository attendanceRepository;

    private final StudentRepository studentRepository;
    private final uz.texnikum.service.TelegramService telegramService;

    private Teacher getCurrentTeacher(Authentication auth) {
        String email = auth.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Foydalanuvchi topilmadi"));
        return teacherRepository.findByUserId(user.getId())
                .orElseGet(() -> teacherRepository.findByEmail(email)
                        .orElseThrow(() -> new RuntimeException("O'qituvchi profili topilmadi")));
    }

    @GetMapping("/me")
    public ResponseEntity<?> getMe(Authentication auth) {
        Teacher teacher = getCurrentTeacher(auth);
        return ResponseEntity.ok(Map.of(
                "id", teacher.getId(),
                "fullName", teacher.getFullName(),
                "email", teacher.getEmail() != null ? teacher.getEmail() : "",
                "phone", teacher.getPhone() != null ? teacher.getPhone() : "",
                "position", teacher.getPosition() != null ? teacher.getPosition() : "",
                "subject", teacher.getSubject() != null ? teacher.getSubject() : "",
                "photoUrl", teacher.getPhotoUrl() != null ? teacher.getPhotoUrl() : "",
                "status", teacher.getStatus() != null ? teacher.getStatus() : "ACTIVE"
        ));
    }

    @GetMapping("/my-groups")
    public List<Group> getMyGroups(Authentication auth) {
        Teacher teacher = getCurrentTeacher(auth);
        return teacherAssignmentRepository.findDistinctGroupsByTeacherId(teacher.getId());
    }

    @GetMapping("/my-lessons")
    public List<Lesson> getMyLessons(
            Authentication auth,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date
    ) {
        Teacher teacher = getCurrentTeacher(auth);
        if (date == null) {
            return lessonRepository.findByTeacherId(teacher.getId());
        }
        
        DayOfWeek dow = date.getDayOfWeek();
        String dayName = dow.name(); // e.g. MONDAY
        
        List<Lesson> allTeacherLessons = lessonRepository.findByTeacherId(teacher.getId());
        return allTeacherLessons.stream()
                .filter(l -> l.getDayOfWeek().equalsIgnoreCase(dayName) || 
                             l.getDayOfWeek().equalsIgnoreCase(translateDay(dow)))
                .collect(Collectors.toList());
    }

    @GetMapping("/groups/{groupId}/students")
    public ResponseEntity<?> getGroupStudents(Authentication auth, @PathVariable Long groupId) {
        Teacher teacher = getCurrentTeacher(auth);
        
        // Ensure teacher is assigned to this group
        boolean isAssigned = teacherAssignmentRepository.findByTeacherId(teacher.getId())
                .stream().anyMatch(ta -> ta.getGroup().getId().equals(groupId));
                
        if (!isAssigned) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("message", "Siz ushbu guruhga biriktirilmagansiz"));
        }

        List<Student> students = groupStudentRepository.findByGroupId(groupId).stream()
                .map(GroupStudent::getStudent)
                .collect(Collectors.toList());

        return ResponseEntity.ok(students);
    }

    // ─── 3-LEVEL AUTHORIZATION ATTENDANCE SAVE ───────────────
    @PostMapping("/attendance")
    public ResponseEntity<?> markAttendance(Authentication auth, @RequestBody AttendanceRequest req) {
        Teacher currentTeacher = getCurrentTeacher(auth);
        
        if (req.getLessonId() == null || req.getDate() == null || req.getRecords() == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "lessonId, date va records talab qilinadi"));
        }

        Lesson lesson = lessonRepository.findById(req.getLessonId()).orElse(null);
        if (lesson == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "Dars topilmadi"));
        }

        TeacherAssignment ta = lesson.getTeacherAssignment();
        
        // LEVEL 3 BACKEND ENFORCEMENT: Check if current teacher owns this assignment/lesson
        if (!ta.getTeacher().getId().equals(currentTeacher.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("message", "Siz ushbu guruh uchun davomat olish huquqiga ega emassiz"));
        }

        User user = userRepository.findByEmail(auth.getName()).orElse(null);

        // Validate each student belongs to the group
        for (AttendanceRecord record : req.getRecords()) {
            if (!groupStudentRepository.existsByGroupIdAndStudentId(ta.getGroup().getId(), record.getStudentId())) {
                return ResponseEntity.badRequest().body(Map.of("message", "ID " + record.getStudentId() + " li talaba ushbu guruhda emas"));
            }
        }

        // Save or update attendance records
        List<Attendance> savedList = new ArrayList<>();
        for (AttendanceRecord record : req.getRecords()) {
            Attendance attendance = attendanceRepository
                    .findByLessonIdAndStudentIdAndDate(req.getLessonId(), record.getStudentId(), req.getDate())
                    .orElse(new Attendance());

            attendance.setLesson(lesson);
            attendance.setStudent(Student.builder().id(record.getStudentId()).build());
            attendance.setDate(req.getDate());
            attendance.setStatus(Attendance.Status.valueOf(record.getStatus().toUpperCase()));
            attendance.setMarkedBy(user);
            
            Attendance saved = attendanceRepository.save(attendance);
            savedList.add(saved);

            if ("ABSENT".equalsIgnoreCase(record.getStatus())) {
                try {
                    Student st = studentRepository.findById(record.getStudentId()).orElse(null);
                    if (st != null && st.getUser() != null) {
                        String subjectName = ta.getSubject() != null ? ta.getSubject().getName() : "Fan";
                        String msgText = String.format(
                            "⚠️ Diqqat! Siz %s kuni soat %s-%s dagi '%s' fanidan darsda YO'Q deb belgilandingiz.",
                            req.getDate(), lesson.getStartTime(), lesson.getEndTime(), subjectName
                        );
                        telegramService.notifyUser(
                            st.getUser().getId(),
                            uz.texnikum.model.Notification.NotificationType.ATTENDANCE_ABSENT,
                            msgText
                        );
                    }
                } catch (Exception ex) {
                    // Ignore notification exceptions so attendance saving is not blocked
                }
            }
        }

        return ResponseEntity.ok(Map.of("message", "Davomat saqlandi", "count", savedList.size()));
    }

    @GetMapping("/attendance")
    public List<Attendance> getAttendanceHistory(
            Authentication auth,
            @RequestParam(required = false) Long groupId,
            @RequestParam(required = false) Long subjectId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fromDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate toDate
    ) {
        Teacher teacher = getCurrentTeacher(auth);
        LocalDate start = from != null ? from : fromDate;
        LocalDate end   = to != null ? to : toDate;
        return attendanceRepository.findByTeacherFilters(teacher.getId(), groupId, subjectId, start, end);
    }

    private String translateDay(DayOfWeek dow) {
        switch (dow) {
            case MONDAY: return "Dushanba";
            case TUESDAY: return "Seshanba";
            case WEDNESDAY: return "Chorshanba";
            case THURSDAY: return "Payshanba";
            case FRIDAY: return "Juma";
            case SATURDAY: return "Shanba";
            default: return "Yakshanba";
        }
    }

    @Data
    public static class AttendanceRequest {
        private Long lessonId;
        @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
        private LocalDate date;
        private List<AttendanceRecord> records;
    }

    @Data
    public static class AttendanceRecord {
        private Long studentId;
        private String status; // PRESENT, ABSENT, LATE, EXCUSED
    }
}
