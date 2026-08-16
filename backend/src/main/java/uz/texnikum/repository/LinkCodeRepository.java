package uz.texnikum.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import uz.texnikum.model.LinkCode;

import java.util.Optional;

public interface LinkCodeRepository extends JpaRepository<LinkCode, Long> {

    Optional<LinkCode> findByCodeAndUsedFalse(String code);
}
