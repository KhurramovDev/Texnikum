package uz.texnikum.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import uz.texnikum.model.Program;
import uz.texnikum.repository.ProgramRepository;

import java.util.List;

@RestController
@RequestMapping("/api/programs")
@RequiredArgsConstructor
public class ProgramController {

    private final ProgramRepository programRepository;

    @GetMapping
    public List<Program> getAll() {
        return programRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Program> getById(@PathVariable Long id) {
        return programRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Program create(@RequestBody Program program) {
        return programRepository.save(program);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Program> update(@PathVariable Long id, @RequestBody Program updated) {
        return programRepository.findById(id).map(p -> {
            p.setName(updated.getName());
            p.setDescription(updated.getDescription());
            p.setDuration(updated.getDuration());
            p.setSubjects(updated.getSubjects());
            p.setCareerOpportunities(updated.getCareerOpportunities());
            if (updated.getIcon() != null) p.setIcon(updated.getIcon());
            if (updated.getStudentCount() != null) p.setStudentCount(updated.getStudentCount());
            return ResponseEntity.ok(programRepository.save(p));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!programRepository.existsById(id)) return ResponseEntity.notFound().build();
        programRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
