package uz.texnikum.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import uz.texnikum.service.TelegramService;

import java.util.Map;

/**
 * Admin panelidan barcha ulangan foydalanuvchilarga bir martalik
 * xabar yuborish. Faqat ADMIN roli (SecurityConfig'da cheklanadi).
 */
@RestController
@RequestMapping("/api/admin/notifications")
@RequiredArgsConstructor
public class AdminNotificationController {

    private final TelegramService telegramService;

    public record BroadcastRequest(String message) {}
    public record BroadcastResponse(int sentCount) {}

    @PostMapping("/broadcast")
    public BroadcastResponse broadcast(@RequestBody BroadcastRequest req) {
        int count = telegramService.broadcastToAll(req.message());
        return new BroadcastResponse(count);
    }
}
