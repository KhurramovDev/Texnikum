package uz.texnikum.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import uz.texnikum.dto.LinkCodeResponse;
import uz.texnikum.dto.NotificationStatusResponse;
import uz.texnikum.model.LinkCode;
import uz.texnikum.model.TelegramLink;
import uz.texnikum.model.User;
import uz.texnikum.repository.TelegramLinkRepository;
import uz.texnikum.repository.UserRepository;
import uz.texnikum.service.TelegramService;

/**
 * Tizimga kirgan foydalanuvchi (STUDENT / TEACHER / ADMIN) uchun
 * Telegram bog'lash endpointlari. JWT tokendagi email orqali
 * foydalanuvchi aniqlanadi - portal.controller kabi.
 */
@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final TelegramService telegramService;
    private final TelegramLinkRepository telegramLinkRepository;
    private final UserRepository userRepository;

    private Long currentUserId(Authentication auth) {
        User user = userRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new RuntimeException("Foydalanuvchi topilmadi"));
        return user.getId();
    }

    @PostMapping("/generate-link-code")
    public LinkCodeResponse generateLinkCode(Authentication auth) {
        Long userId = currentUserId(auth);
        LinkCode code = telegramService.generateLinkCode(userId, null);
        return new LinkCodeResponse(code.getCode(), code.getExpiresAt());
    }

    @GetMapping("/status")
    public NotificationStatusResponse status(Authentication auth) {
        Long userId = currentUserId(auth);
        return telegramLinkRepository.findByUserIdAndStatus(userId, TelegramLink.LinkStatus.ACTIVE)
                .map(link -> new NotificationStatusResponse(true, link.getTelegramUsername()))
                .orElse(new NotificationStatusResponse(false, null));
    }

    @DeleteMapping("/unlink")
    public void unlink(Authentication auth) {
        Long userId = currentUserId(auth);
        telegramLinkRepository.findByUserIdAndStatus(userId, TelegramLink.LinkStatus.ACTIVE)
                .ifPresent(link -> {
                    link.setStatus(TelegramLink.LinkStatus.UNLINKED);
                    telegramLinkRepository.save(link);
                });
    }
}
