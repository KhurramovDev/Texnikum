package uz.texnikum.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import uz.texnikum.model.Leader;
import uz.texnikum.repository.LeaderRepository;

import java.util.List;

@RestController
@RequestMapping("/api/leaders")
@RequiredArgsConstructor
public class LeaderController {

    private final LeaderRepository leaderRepository;

    // ─── PUBLIC: barcha rahbariyatni olish ────────────────────
    @GetMapping
    public List<Leader> getAll() {
        return leaderRepository.findByOrderBySortOrderAsc();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Leader> getOne(@PathVariable Long id) {
        return leaderRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ─── ADMIN: yaratish ──────────────────────────────────────
    @PostMapping
    public ResponseEntity<Leader> create(@RequestBody Leader leader) {
        return ResponseEntity.ok(leaderRepository.save(leader));
    }

    // ─── ADMIN: yangilash ─────────────────────────────────────
    @PutMapping("/{id}")
    public ResponseEntity<Leader> update(@PathVariable Long id, @RequestBody Leader updated) {
        return leaderRepository.findById(id).map(l -> {
            l.setFullName(updated.getFullName());
            l.setRole(updated.getRole());
            l.setPhone(updated.getPhone());
            l.setEmail(updated.getEmail());
            l.setSubject(updated.getSubject());
            l.setBio(updated.getBio());
            l.setSortOrder(updated.getSortOrder());
            if (updated.getPhotoUrl() != null && !updated.getPhotoUrl().isBlank()) {
                l.setPhotoUrl(updated.getPhotoUrl());
            }
            return ResponseEntity.ok(leaderRepository.save(l));
        }).orElse(ResponseEntity.notFound().build());
    }

    // ─── ADMIN: o'chirish ─────────────────────────────────────
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!leaderRepository.existsById(id)) return ResponseEntity.notFound().build();
        leaderRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
