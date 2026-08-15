package uz.texnikum.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import uz.texnikum.service.TelegramService;

import java.util.Map;

/**
 * Telegram serverlaridan keladigan webhook so'rovlarini qabul qiladi.
 * Webhook manzili Telegram'ga bot yaratilgandan keyin bir marta
 * ro'yxatdan o'tkaziladi:
 *
 *   https://api.telegram.org/bot<TOKEN>/setWebhook?url=https://domen.uz/api/telegram/webhook&secret_token=<SECRET>
 */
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
        // Faqat haqiqatan Telegramdan kelayotganini tekshirish
        if (webhookSecret != null && !webhookSecret.equals(secretHeader)) {
            return ResponseEntity.status(403).build();
        }

        telegramService.processUpdate(update);
        return ResponseEntity.ok().build();
    }
}
