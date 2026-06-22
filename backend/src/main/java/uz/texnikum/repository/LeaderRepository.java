package uz.texnikum.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import uz.texnikum.model.Leader;
import java.util.List;

public interface LeaderRepository extends JpaRepository<Leader, Long> {
    List<Leader> findByOrderBySortOrderAsc();
}
