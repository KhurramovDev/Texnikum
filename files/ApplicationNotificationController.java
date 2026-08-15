package uz.texnikum.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import uz.texnikum.dto.LinkCodeResponse;
import uz.texnikum.model.LinkCode;
import uz.texnikum.service.TelegramService;

/**
 * Ro'yxatdan o'tmagan abituriyentlar uchun - ariza yuborilgach,
 * ariza holatini Telegram orqali kuzatish imkoniyati.
 * Autentifikatsiya talab qilinmaydi, faqat applicationId kifoya
 * (bu ariza yuborilganda frontendga qaytariladi).
 */
@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class ApplicationNotificationController {

    private final TelegramService telegramService;

    @PostMapping("/{applicationId}/generate-link-code")
    public LinkCodeResponse generateLinkCode(@PathVariable Long applicationId) {
        LinkCode code = telegramService.generateLinkCode(null, applicationId);
        return new LinkCodeResponse(code.getCode(), code.getExpiresAt());
    }
}
