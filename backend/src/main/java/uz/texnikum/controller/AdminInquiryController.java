package uz.texnikum.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import uz.texnikum.model.Inquiry;
import uz.texnikum.repository.InquiryRepository;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/inquiries")
@RequiredArgsConstructor
public class AdminInquiryController {

    private final InquiryRepository inquiryRepository;

    @GetMapping
    public List<Inquiry> getAll(@RequestParam(required = false) String status) {
        if (status != null && !status.isBlank() && !"ALL".equalsIgnoreCase(status)) {
            return inquiryRepository.findByStatusOrderByCreatedAtDesc(status.toUpperCase());
        }
        return inquiryRepository.findByOrderByCreatedAtDesc();
    }

    @GetMapping("/unread-count")
    public ResponseEntity<?> getUnreadCount() {
        long unread = inquiryRepository.countByStatus("YANGI");
        return ResponseEntity.ok(Map.of("unreadCount", unread));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return inquiryRepository.findById(id).map(inquiry -> {
            String newStatus = body.get("status");
            String adminNote = body.get("adminNote");

            if (newStatus != null && !newStatus.isBlank()) {
                inquiry.setStatus(newStatus.toUpperCase());
            }
            if (adminNote != null) {
                inquiry.setAdminNote(adminNote);
            }
            return ResponseEntity.ok(inquiryRepository.save(inquiry));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!inquiryRepository.existsById(id)) return ResponseEntity.notFound().build();
        inquiryRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
