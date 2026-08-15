package uz.texnikum.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import uz.texnikum.service.TelegramService;

import java.util.Map;

@RestController
@RequestMapping("/api/telegram")
@RequiredArgsConstructor
public class TelegramWebhookController {

    private final TelegramService telegramService;

    @Value("${telegram.webhook.secret}")
    private String webhookSecret;

    @PostMapping("/webhook")
    public ResponseEntity<Void> webhook(
            @RequestHeader(value = "X-Telegram-Bot-Api-Secret-Token", required = false) String secretHeader,
            @RequestBody Map<String, Object> update
    ) {
        if (webhookSecret != null && !webhookSecret.isBlank() && !webhookSecret.equals(secretHeader)) {
            return ResponseEntity.status(403).build();
        }

        telegramService.processUpdate(update);
        return ResponseEntity.ok().build();
    }
}
