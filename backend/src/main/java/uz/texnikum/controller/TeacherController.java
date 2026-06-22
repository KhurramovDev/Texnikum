package uz.texnikum.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import uz.texnikum.model.Teacher;
import uz.texnikum.repository.TeacherRepository;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/teachers")
@RequiredArgsConstructor
public class TeacherController {

    private final TeacherRepository teacherRepository;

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
    public ResponseEntity<Teacher> create(@RequestBody Teacher teacher) {
        return ResponseEntity.ok(teacherRepository.save(teacher));
    }

    // ─── ADMIN: yangilash ─────────────────────────────────────
    @PutMapping("/{id}")
    public ResponseEntity<Teacher> update(@PathVariable Long id, @RequestBody Teacher updated) {
        return teacherRepository.findById(id).map(t -> {
            t.setFullName(updated.getFullName());
            t.setPosition(updated.getPosition());
            t.setSubject(updated.getSubject());
            t.setExperience(updated.getExperience());
            t.setEducation(updated.getEducation());
            t.setCategory(updated.getCategory());
            t.setPhone(updated.getPhone());
            t.setEmail(updated.getEmail());
            t.setBio(updated.getBio());
            if (updated.getPhotoUrl() != null && !updated.getPhotoUrl().isBlank()) {
                t.setPhotoUrl(updated.getPhotoUrl());
            }
            return ResponseEntity.ok(teacherRepository.save(t));
        }).orElse(ResponseEntity.notFound().build());
    }

    // ─── ADMIN: o'chirish ─────────────────────────────────────
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!teacherRepository.existsById(id)) return ResponseEntity.notFound().build();
        teacherRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
