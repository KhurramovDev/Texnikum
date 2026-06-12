package uz.texnikum.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import uz.texnikum.model.Application;

public interface ApplicationRepository extends JpaRepository<Application, Long> {}
