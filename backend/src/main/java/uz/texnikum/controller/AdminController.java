package uz.texnikum.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import uz.texnikum.model.*;
import uz.texnikum.repository.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final ApplicationRepository applicationRepository;
    private final StudentRepository studentRepository;
    private final UserRepository userRepository;
    private final AnnouncementRepository announcementRepository;
    private final ProgramRepository programRepository;
    private final SubjectRepository subjectRepository;
    private final ScheduleRepository scheduleRepository;
    private final GroupScheduleFileRepository groupScheduleFileRepository;
    private final uz.texnikum.service.TelegramService telegramService;
    private final TeacherRepository teacherRepository;
    private final org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    // ─── Metrics ─────────────────────────────────────────────
    @GetMapping("/metrics")
    public Map<String, Object> getMetrics() {
        return Map.of(
                "totalStudents",      studentRepository.count(),
                "totalApplications",  applicationRepository.count(),
                "pendingApplications", applicationRepository.findAll().stream()
                        .filter(a -> "PENDING".equals(a.getStatus())).count(),
                "totalAnnouncements", announcementRepository.count(),
                "totalPrograms",      programRepository.count(),
                "totalSubjects",      subjectRepository.count()
        );
    }

    // ─── Applications ─────────────────────────────────────────
    @GetMapping("/applications")
    public List<Application> getApplications() {
        return applicationRepository.findAll();
    }

    @PutMapping("/applications/{id}/status")
    public ResponseEntity<Application> updateApplicationStatus(
            @PathVariable Long id, @RequestBody Map<String, String> body) {
        return applicationRepository.findById(id).map(app -> {
            Application.Status status = Application.Status.valueOf(body.get("status"));
            app.setStatus(status);
            Application saved = applicationRepository.save(app);

            try {
                String text = switch (status) {
                    case REVIEWED -> "📌 Arizangiz ko'rib chiqilmoqda.";
                    case ACCEPTED -> "🎉 Tabriklaymiz! Sho'rchi 3-son Texnikumiga arizangiz qabul qilindi!";
                    case REJECTED -> "❌ Afsuski, arizangiz rad etildi.";
                    default -> "ℹ️ Ariza holati yangilandi: " + status;
                };

                telegramService.notifyApplication(
                    saved.getId(),
                    uz.texnikum.model.Notification.NotificationType.APPLICATION_STATUS,
                    text
                );
            } catch (Exception ignored) {}

            return ResponseEntity.ok(saved);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/applications/{id}")
    public ResponseEntity<Void> deleteApplication(@PathVariable Long id) {
        if (!applicationRepository.existsById(id)) return ResponseEntity.notFound().build();
        applicationRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // ─── Students ─────────────────────────────────────────────
    @GetMapping("/students")
    public List<Student> getStudents() {
        return studentRepository.findAll();
    }

    @PostMapping("/students")
    public ResponseEntity<?> createStudent(@RequestBody Map<String, Object> body) {
        // Create User first, then Student
        String fullName  = (String) body.get("fullName");
        String email     = (String) body.get("email");
        String password  = (String) body.getOrDefault("password", "student123");
        String phone     = (String) body.getOrDefault("phone", "");
        String code      = (String) body.getOrDefault("studentCode", "");
        String group     = (String) body.getOrDefault("groupName", "");
        int year         = body.containsKey("enrollmentYear") ? (int) body.get("enrollmentYear") : java.time.Year.now().getValue();

        if (userRepository.findByEmail(email).isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Bu email allaqachon mavjud"));
        }

        org.springframework.security.crypto.password.PasswordEncoder encoder =
                new org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder();

        User user = userRepository.save(User.builder()
                .fullName(fullName)
                .email(email)
                .passwordHash(encoder.encode(password))
                .role(User.Role.STUDENT)
                .phone(phone)
                .build());

        Student student = studentRepository.save(Student.builder()
                .user(user)
                .studentCode(code)
                .groupName(group)
                .enrollmentYear(year)
                .build());

        return ResponseEntity.ok(student);
    }

    @PutMapping("/students/{id}")
    public ResponseEntity<Student> updateStudent(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return studentRepository.findById(id).map(s -> {
            if (body.containsKey("groupName"))     s.setGroupName((String) body.get("groupName"));
            if (body.containsKey("studentCode"))   s.setStudentCode((String) body.get("studentCode"));
            if (body.containsKey("enrollmentYear")) s.setEnrollmentYear((Integer) body.get("enrollmentYear"));
            // Update user name/phone if provided
            if (body.containsKey("fullName") || body.containsKey("phone")) {
                User u = s.getUser();
                if (body.containsKey("fullName")) u.setFullName((String) body.get("fullName"));
                if (body.containsKey("phone"))    u.setPhone((String) body.get("phone"));
                userRepository.save(u);
            }
            return ResponseEntity.ok(studentRepository.save(s));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/students/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {
        if (!studentRepository.existsById(id)) return ResponseEntity.notFound().build();
        Student s = studentRepository.findById(id).get();
        Long userId = s.getUser().getId();
        studentRepository.deleteById(id);
        userRepository.deleteById(userId);
        return ResponseEntity.noContent().build();
    }

    // ─── Subjects ─────────────────────────────────────────────
    @GetMapping("/subjects")
    public List<Subject> getSubjects() {
        return subjectRepository.findAll();
    }

    @PostMapping("/subjects")
    public Subject createSubject(@RequestBody Subject subject) {
        return subjectRepository.save(subject);
    }

    @PutMapping("/subjects/{id}")
    public ResponseEntity<Subject> updateSubject(@PathVariable Long id, @RequestBody Subject updated) {
        return subjectRepository.findById(id).map(s -> {
            s.setName(updated.getName());
            s.setDescription(updated.getDescription());
            s.setTeacher(updated.getTeacher());
            s.setCredits(updated.getCredits());
            s.setCategory(updated.getCategory());
            s.setProgram(updated.getProgram());
            return ResponseEntity.ok(subjectRepository.save(s));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/subjects/{id}")
    public ResponseEntity<Void> deleteSubject(@PathVariable Long id) {
        if (!subjectRepository.existsById(id)) return ResponseEntity.notFound().build();
        subjectRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // ─── Schedules ─────────────────────────────────────────────
    @GetMapping("/schedules")
    public List<Schedule> getSchedules() {
        return scheduleRepository.findAll();
    }

    @PostMapping("/schedules")
    public Schedule createSchedule(@RequestBody Schedule schedule) {
        return scheduleRepository.save(schedule);
    }

    @DeleteMapping("/schedules/{id}")
    public ResponseEntity<Void> deleteSchedule(@PathVariable Long id) {
        if (!scheduleRepository.existsById(id)) return ResponseEntity.notFound().build();
        scheduleRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // ─── Group Schedule Files ──────────────────────────────────
    @GetMapping("/group-schedules")
    public List<GroupScheduleFile> getGroupSchedules() {
        return groupScheduleFileRepository.findAll();
    }

    @PostMapping("/group-schedules")
    public ResponseEntity<?> saveGroupSchedule(@RequestBody Map<String, String> body) {
        String groupName = body.get("groupName");
        String fileUrl = body.get("fileUrl");
        if (groupName == null || fileUrl == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "groupName va fileUrl talab qilinadi"));
        }
        
        GroupScheduleFile file = groupScheduleFileRepository.findByGroupName(groupName)
                .orElse(new GroupScheduleFile());
        file.setGroupName(groupName);
        file.setFileUrl(fileUrl);
        return ResponseEntity.ok(groupScheduleFileRepository.save(file));
    }

    @DeleteMapping("/group-schedules/{id}")
    public ResponseEntity<Void> deleteGroupSchedule(@PathVariable Long id) {
        if (!groupScheduleFileRepository.existsById(id)) return ResponseEntity.notFound().build();
        groupScheduleFileRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // ─── ADMIN: Fan o'qituvchilariga hisoblar yaratish ─────────
    @PostMapping("/teachers/generate-accounts")
    public ResponseEntity<?> generateAccounts() {
        List<Teacher> teachers = teacherRepository.findAll();
        int createdCount = 0;
        int updatedCount = 0;
        java.util.List<Map<String, String>> credentials = new java.util.ArrayList<>();

        for (Teacher t : teachers) {
            String subj = t.getSubject();
            String pos = t.getPosition();
            boolean isSubjectTeacher = (subj != null && !subj.isBlank()) ||
                    (pos != null && (pos.toLowerCase().contains("o'qituvchi") || pos.toLowerCase().contains("o‘qituvchi") || pos.toLowerCase().contains("usta")));

            if (isSubjectTeacher) {
                t.setTeacherType("FAN_OQITUVCHISI");

                String email = t.getEmail();
                if (email == null || email.isBlank() || !email.contains("@")) {
                    String cleanName = transliterate(t.getFullName());
                    email = cleanName + "@texnikum.uz";
                    int counter = 1;
                    while (userRepository.findByEmail(email).isPresent() && (t.getUser() == null || !userRepository.findByEmail(email).get().getId().equals(t.getUser().getId()))) {
                        email = cleanName + counter + "@texnikum.uz";
                        counter++;
                    }
                    t.setEmail(email);
                }

                String defaultPassword = "Teacher123$";

                if (t.getUser() == null) {
                    final String userEmail = email;
                    User user = userRepository.findByEmail(userEmail).orElseGet(() ->
                            userRepository.save(User.builder()
                                    .fullName(t.getFullName())
                                    .email(userEmail)
                                    .passwordHash(passwordEncoder.encode(defaultPassword))
                                    .role(User.Role.TEACHER)
                                    .phone(t.getPhone() != null ? t.getPhone() : "")
                                    .build())
                    );
                    t.setUser(user);
                    createdCount++;
                } else {
                    User u = t.getUser();
                    u.setEmail(email);
                    u.setFullName(t.getFullName());
                    u.setPasswordHash(passwordEncoder.encode(defaultPassword));
                    userRepository.save(u);
                    updatedCount++;
                }

                teacherRepository.save(t);

                credentials.add(Map.of(
                        "id", String.valueOf(t.getId()),
                        "fullName", t.getFullName(),
                        "subject", t.getSubject() != null ? t.getSubject() : "",
                        "email", email,
                        "password", defaultPassword,
                        "phone", t.getPhone() != null ? t.getPhone() : ""
                ));
            }
        }

        return ResponseEntity.ok(Map.of(
                "message", "Fan o'qituvchilariga hisoblar muvaffaqiyatli tayyorlandi (" + createdCount + " yangi, " + updatedCount + " yangilandi)",
                "createdCount", createdCount,
                "updatedCount", updatedCount,
                "credentials", credentials
        ));
    }

    private String transliterate(String input) {
        if (input == null) return "teacher";
        String s = input.toLowerCase()
                .replace("o'", "o").replace("g'", "g").replace("sh", "sh").replace("ch", "ch")
                .replace("o‘", "o").replace("g‘", "g").replace("oʻ", "o").replace("gʻ", "g")
                .replace("’", "").replace("'", "").replace("`", "")
                .replaceAll("[^a-z0-9\\s]", " ")
                .trim();
        String[] parts = s.split("\\s+");
        if (parts.length >= 2) {
            return parts[1] + "." + parts[0];
        } else if (parts.length == 1 && !parts[0].isBlank()) {
            return parts[0];
        }
        return "teacher" + System.currentTimeMillis() % 1000;
    }
}
