package uz.texnikum.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import uz.texnikum.model.TelegramLink;

import java.util.List;
import java.util.Optional;

public interface TelegramLinkRepository extends JpaRepository<TelegramLink, Long> {

    Optional<TelegramLink> findByTelegramChatId(String chatId);

    Optional<TelegramLink> findByUserIdAndStatus(Long userId, TelegramLink.LinkStatus status);

    Optional<TelegramLink> findByApplicationIdAndStatus(Long applicationId, TelegramLink.LinkStatus status);

    boolean existsByTelegramChatId(String chatId);

    List<TelegramLink> findByStatus(TelegramLink.LinkStatus status);
}
