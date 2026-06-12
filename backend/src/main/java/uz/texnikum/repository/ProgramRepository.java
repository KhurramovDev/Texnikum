package uz.texnikum.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import uz.texnikum.model.Program;

public interface ProgramRepository extends JpaRepository<Program, Long> {}
