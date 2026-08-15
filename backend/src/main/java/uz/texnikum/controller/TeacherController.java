package uz.texnikum.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import uz.texnikum.model.Teacher;
import uz.texnikum.model.User;
import uz.texnikum.repository.TeacherRepository;
import uz.texnikum.repository.UserRepository;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/teachers")
@RequiredArgsConstructor
public class TeacherController {

    private final TeacherRepository teacherRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    // ─── PUBLIC: barcha o'qituvchilarni olish ─────────────────
    @GetMapping
    public List<Teacher> getAll() {
        return teacherRepository.findByOrderByFullNameAsc();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Teacher> getOne(@PathVariable Long id) {
        return teacherRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ─── ADMIN: yaratish ──────────────────────────────────────
    @PostMapping
    public ResponseEntity<?> create(@RequestBody Map<String, Object> body) {
        String teacherType = (String) body.getOrDefault("teacherType", "BOSHQA");
        String fullName    = (String) body.get("fullName");
        String email       = (String) body.getOrDefault("email", "");
        String password    = (String) body.getOrDefault("password", "");
        String position    = (String) body.getOrDefault("position", "");
        String subject     = (String) body.getOrDefault("subject", "");
        String experience  = (String) body.getOrDefault("experience", "");
        String education   = (String) body.getOrDefault("education", "");
        String category    = (String) body.getOrDefault("category", "");
        String phone       = (String) body.getOrDefault("phone", "");
        String bio         = (String) body.getOrDefault("bio", "");
        String photoUrl    = (String) body.getOrDefault("photoUrl", "");
        String telegramChatId = (String) body.getOrDefault("telegramChatId", "");

        if (fullName == null || fullName.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Ism-familiya majburiy"));
        }

        Teacher teacher = Teacher.builder()
                .fullName(fullName)
                .position(position)
                .subject(subject)
                .experience(experience)
                .education(education)
                .category(category)
                .phone(phone)
                .email(email)
                .bio(bio)
                .photoUrl(photoUrl)
                .teacherType(teacherType)
                .telegramChatId(telegramChatId != null && !telegramChatId.isBlank() ? telegramChatId.trim() : null)
                .build();

        // FAN_OQITUVCHISI bo'lsa — login/parol bilan User yaratiladi
        if ("FAN_OQITUVCHISI".equals(teacherType)) {
            if (email.isBlank() || password.isBlank()) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Fan o'qituvchisi uchun email va parol majburiy"));
            }
            if (userRepository.findByEmail(email).isPresent()) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Bu email allaqachon tizimda mavjud: " + email));
            }
            User user = userRepository.save(User.builder()
                    .fullName(fullName)
                    .email(email)
                    .passwordHash(passwordEncoder.encode(password))
                    .role(User.Role.TEACHER)
                    .phone(phone)
                    .build());
            teacher.setUser(user);
        }

        return ResponseEntity.ok(teacherRepository.save(teacher));
    }

    // ─── ADMIN: yangilash ─────────────────────────────────────
    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return teacherRepository.findById(id).map(t -> {

            String newFullName = (String) body.getOrDefault("fullName", t.getFullName());
            String newPosition = (String) body.getOrDefault("position", t.getPosition());
            String newSubject  = (String) body.getOrDefault("subject",  t.getSubject());
            String newExp      = (String) body.getOrDefault("experience", t.getExperience());
            String newEdu      = (String) body.getOrDefault("education", t.getEducation());
            String newCat      = (String) body.getOrDefault("category",  t.getCategory());
            String newPhone    = (String) body.getOrDefault("phone",     t.getPhone());
            String newEmail    = (String) body.getOrDefault("email",     t.getEmail());
            String newBio      = (String) body.getOrDefault("bio",       t.getBio());
            String newPhoto    = (String) body.getOrDefault("photoUrl",  t.getPhotoUrl());
            String newPassword = (String) body.getOrDefault("password",  "");
            String newType     = (String) body.getOrDefault("teacherType", t.getTeacherType());

            t.setFullName(newFullName);
            t.setPosition(newPosition);
            t.setSubject(newSubject);
            t.setExperience(newExp);
            t.setEducation(newEdu);
            t.setCategory(newCat);
            t.setPhone(newPhone);
            t.setEmail(newEmail);
            t.setBio(newBio);
            if (newPhoto != null && !newPhoto.isBlank()) t.setPhotoUrl(newPhoto);
            if (body.containsKey("status")) t.setStatus((String) body.get("status"));
            t.setTeacherType(newType);

            if (body.containsKey("telegramChatId")) {
                String tgId = (String) body.get("telegramChatId");
                t.setTelegramChatId(tgId != null && !tgId.isBlank() ? tgId.trim() : null);
            }

            // ── FAN_OQITUVCHISI: User yaratish yoki yangilash ──
            if ("FAN_OQITUVCHISI".equals(newType)) {
                if (newEmail == null || newEmail.isBlank()) {
                    return ResponseEntity.badRequest()
                            .body(Map.of("message", "Fan o'qituvchisi uchun email majburiy"));
                }

                if (t.getUser() == null) {
                    // Yangi User yaratish
                    if (newPassword.isBlank()) {
                        return ResponseEntity.badRequest()
                                .body(Map.of("message", "Fan o'qituvchisi uchun parol majburiy"));
                    }
                    // Email boshqa user'da bormi?
                    var existing = userRepository.findByEmail(newEmail);
                    if (existing.isPresent()) {
                        return ResponseEntity.badRequest()
                                .body(Map.of("message", "Bu email allaqachon tizimda mavjud: " + newEmail));
                    }
                    User user = userRepository.save(User.builder()
                            .fullName(newFullName)
                            .email(newEmail)
                            .passwordHash(passwordEncoder.encode(newPassword))
                            .role(User.Role.TEACHER)
                            .phone(newPhone != null ? newPhone : "")
                            .build());
                    t.setUser(user);
                } else {
                    // Mavjud User'ni yangilash
                    User u = t.getUser();
                    u.setFullName(newFullName);
                    u.setPhone(newPhone != null ? newPhone : "");

                    // Email o'zgargan bo'lsa, boshqa user'da yo'qligini tekshir
                    if (!newEmail.equals(u.getEmail())) {
                        var conflict = userRepository.findByEmail(newEmail);
                        if (conflict.isPresent() && !conflict.get().getId().equals(u.getId())) {
                            return ResponseEntity.badRequest()
                                    .body(Map.of("message", "Bu email allaqachon tizimda mavjud: " + newEmail));
                        }
                        u.setEmail(newEmail);
                    }

                    // Parol berilgan bo'lsa yangilash
                    if (!newPassword.isBlank()) {
                        u.setPasswordHash(passwordEncoder.encode(newPassword));
                    }
                    userRepository.save(u);
                }
            }

            // ── BOSHQA: User bog'langan bo'lsa ajratib qo'yish ──
            if ("BOSHQA".equals(newType) && t.getUser() != null) {
                Long userId = t.getUser().getId();
                t.setUser(null);
                teacherRepository.save(t);
                userRepository.deleteById(userId);
                return ResponseEntity.ok(teacherRepository.findById(id).orElse(t));
            }

            return ResponseEntity.ok(teacherRepository.save(t));
        }).orElse(ResponseEntity.notFound().build());
    }

    // ─── ADMIN: o'chirish ─────────────────────────────────────
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!teacherRepository.existsById(id)) return ResponseEntity.notFound().build();
        Teacher t = teacherRepository.findById(id).get();
        Long userId = t.getUser() != null ? t.getUser().getId() : null;
        teacherRepository.deleteById(id);
        if (userId != null) userRepository.deleteById(userId);
        return ResponseEntity.noContent().build();
    }

    // ─── ADMIN: Barcha fan o'qituvchilariga avtomatik login/parol yaratish ─────
    @PostMapping({"/generate-accounts", "/api/admin/teachers/generate-accounts"})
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

                // Generate clean transliterated email if not set
                String email = t.getEmail();
                if (email == null || email.isBlank() || !email.contains("@")) {
                    String cleanName = transliterate(t.getFullName());
                    email = cleanName + "@texnikum.uz";
                    // Check uniqueness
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
            return parts[1] + "." + parts[0]; // familiya.ism
        } else if (parts.length == 1 && !parts[0].isBlank()) {
            return parts[0];
        }
        return "teacher" + System.currentTimeMillis() % 1000;
    }
}
