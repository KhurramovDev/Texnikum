package uz.texnikum.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import uz.texnikum.model.Inquiry;
import uz.texnikum.repository.InquiryRepository;

import java.util.Map;

@RestController
@RequestMapping("/api/inquiries")
@RequiredArgsConstructor
public class InquiryController {

    private final InquiryRepository inquiryRepository;

    @PostMapping
    public ResponseEntity<?> submit(@RequestBody Map<String, String> body) {
        String fullName = body.get("name");
        if (fullName == null || fullName.isBlank()) {
            fullName = body.get("fullName");
        }
        String email = body.get("email");
        String phone = body.get("phone");
        String subject = body.get("subject");
        String message = body.get("message");

        if (fullName == null || fullName.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Ism-familiya majburiy"));
        }
        if (message == null || message.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Xabar matni majburiy"));
        }

        Inquiry inquiry = Inquiry.builder()
                .fullName(fullName.trim())
                .email(email != null ? email.trim() : null)
                .phone(phone != null ? phone.trim() : null)
                .subject(subject != null ? subject.trim() : "Umumiy murojaat")
                .message(message.trim())
                .status("YANGI")
                .build();

        inquiryRepository.save(inquiry);
        return ResponseEntity.ok(Map.of("message", "Murojaatingiz muvaffaqiyatli qabul qilindi"));
    }
}
