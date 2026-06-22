package uz.texnikum.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import uz.texnikum.model.Announcement;
import uz.texnikum.repository.AnnouncementRepository;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class AnnouncementController {

    private final AnnouncementRepository announcementRepository;

    // Public — only published public announcements
    @GetMapping("/api/announcements")
    public List<Announcement> getPublic() {
        return announcementRepository.findByIsPublicTrueOrderByPublishedAtDesc();
    }

    // Auth — all announcements (for student portal)
    @GetMapping("/api/portal/announcements")
    public List<Announcement> getAll() {
        return announcementRepository.findAllByOrderByPublishedAtDesc();
    }

    // Admin — get all announcements
    @GetMapping("/api/admin/announcements")
    public List<Announcement> getAllForAdmin() {
        return announcementRepository.findAllByOrderByPublishedAtDesc();
    }

    // Admin — create
    @PostMapping("/api/admin/announcements")
    public Announcement create(@RequestBody Announcement announcement) {
        return announcementRepository.save(announcement);
    }

    // Admin — update
    @PutMapping("/api/admin/announcements/{id}")
    public ResponseEntity<Announcement> update(@PathVariable Long id, @RequestBody Announcement updated) {
        return announcementRepository.findById(id).map(a -> {
            a.setTitle(updated.getTitle());
            a.setBody(updated.getBody());
            a.setImageUrl(updated.getImageUrl());
            a.setCategory(updated.getCategory());
            a.setPublic(updated.isPublic());
            return ResponseEntity.ok(announcementRepository.save(a));
        }).orElse(ResponseEntity.notFound().build());
    }

    // Admin — delete
    @DeleteMapping("/api/admin/announcements/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!announcementRepository.existsById(id)) return ResponseEntity.notFound().build();
        announcementRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
