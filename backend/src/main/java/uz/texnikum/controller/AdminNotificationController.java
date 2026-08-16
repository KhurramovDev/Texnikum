package uz.texnikum.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import uz.texnikum.model.Teacher;
import uz.texnikum.repository.TeacherRepository;
import uz.texnikum.service.TelegramService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/notifications")
@RequiredArgsConstructor
public class AdminNotificationController {

    private final TelegramService telegramService;
    private final TeacherRepository teacherRepository;
    private final uz.texnikum.repository.TelegramLinkRepository telegramLinkRepository;

    @PostMapping("/broadcast")
    public ResponseEntity<?> broadcast(@RequestBody Map<String, String> body) {
        String message = body.get("message");
        String target  = body.getOrDefault("target", "ALL");

        if (message == null || message.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Xabar matni kiritilmadi"));
        }

        int sent = telegramService.broadcast(message, target);
        return ResponseEntity.ok(Map.of(
                "sent", sent,
                "sentCount", sent,
                "message", "Xabar " + sent + " ta foydalanuvchiga muvaffaqiyatli yuborildi"
        ));
    }

    @GetMapping("/stats")
    public ResponseEntity<?> getStats() {
        return ResponseEntity.ok(telegramService.getFullStats());
    }

    @PostMapping("/manual-link")
    public ResponseEntity<?> manualLink(@RequestBody Map<String, String> body) {
        String teacherIdStr = body.get("teacherId");
        String chatId       = body.get("chatId");

        if (chatId == null || chatId.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Telegram Chat ID majburiy"));
        }

        if (teacherIdStr != null && !teacherIdStr.isBlank()) {
            Long teacherId = Long.parseLong(teacherIdStr);
            return teacherRepository.findById(teacherId).map(t -> {
                t.setTelegramChatId(chatId.trim());
                teacherRepository.save(t);
                if (t.getUser() != null) {
                    telegramService.saveTelegramLink(t.getUser().getId(), null, chatId.trim(), t.getFullName());
                }
                // Send test welcome message
                telegramService.sendRaw(chatId.trim(),
                    "✅ Assalomu alaykum, " + t.getFullName() + "!\n" +
                    "Administrator sizning Telegram hisobingizni Sho'rchi 3-son Texnikumi tizimiga muvaffaqiyatli bog'ladi.");
                return ResponseEntity.ok(Map.of("message", t.getFullName() + " uchun Telegram muvaffaqiyatli bog'landi"));
            }).orElse(ResponseEntity.notFound().build());
        }

        return ResponseEntity.badRequest().body(Map.of("message", "O'qituvchi tanlanmadi"));
    }

    @GetMapping("/teachers-link-status")
    public ResponseEntity<?> getTeachersLinkStatus() {
        List<Teacher> teachers = teacherRepository.findAll();
        var result = teachers.stream().map(t -> Map.of(
                "id", t.getId(),
                "fullName", t.getFullName(),
                "phone", t.getPhone() != null ? t.getPhone() : "",
                "subject", t.getSubject() != null ? t.getSubject() : "",
                "telegramChatId", t.getTelegramChatId() != null ? t.getTelegramChatId() : "",
                "isLinked", t.getTelegramChatId() != null && !t.getTelegramChatId().isBlank()
        )).toList();
        return ResponseEntity.ok(result);
    }

    @GetMapping("/linked-users")
    public ResponseEntity<?> getLinkedUsers() {
        return ResponseEntity.ok(telegramLinkRepository.findAll());
    }
}
