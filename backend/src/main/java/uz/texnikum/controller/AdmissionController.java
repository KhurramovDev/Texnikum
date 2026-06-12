package uz.texnikum.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import uz.texnikum.model.Application;
import uz.texnikum.repository.ApplicationRepository;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admissions")
@RequiredArgsConstructor
public class AdmissionController {

    private final ApplicationRepository applicationRepository;

    @PostMapping
    public ResponseEntity<?> submit(@RequestBody Application application) {
        Application saved = applicationRepository.save(application);
        return ResponseEntity.ok(Map.of("message", "Ariza muvaffaqiyatli qabul qilindi", "id", saved.getId()));
    }

    @GetMapping
    public List<Application> getAll() {
        return applicationRepository.findAll();
    }
}
