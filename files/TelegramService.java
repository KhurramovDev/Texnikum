package uz.texnikum.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import uz.texnikum.model.LinkCode;
import uz.texnikum.model.Notification;
import uz.texnikum.model.TelegramLink;
import uz.texnikum.repository.LinkCodeRepository;
import uz.texnikum.repository.NotificationRepository;
import uz.texnikum.repository.TelegramLinkRepository;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.Optional;
import java.util.Random;

/**
 * Telegram Bot API bilan ishlaydigan servis.
 * - Xabar yuborish (sendMessage)
 * - Bog'lash kodi generatsiya qilish
 * - Webhook orqali kelgan xabarlarni qayta ishlash
 *
 * Hech qanday tashqi kutubxona shart emas - oddiy HTTP so'rov orqali
 * Telegram Bot API bilan gaplashadi. Bepul, cheksiz limit.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class TelegramService {

    @Value("${telegram.bot.token}")
    private String botToken;

    @Value("${telegram.bot.username}")
    private String botUsername; // masalan: Shorchi3Texnikum_bot

    private final TelegramLinkRepository telegramLinkRepository;
    private final LinkCodeRepository linkCodeRepository;
    private final NotificationRepository notificationRepository;

    private WebClient webClient() {
        return WebClient.builder()
                .baseUrl("https://api.telegram.org/bot" + botToken)
                .build();
    }

    // ====================================================================
    // 1. BOG'LASH KODI YARATISH
    // ====================================================================

    /**
     * Foydalanuvchi (yoki abituriyent ariza) uchun 6 xonali bir martalik
     * kod yaratadi. Kod 10 daqiqa amal qiladi.
     */
    public LinkCode generateLinkCode(Long userId, Long applicationId) {
        String code = String.format("%06d", new Random().nextInt(999999));

        LinkCode linkCode = new LinkCode();
        linkCode.setCode(code);
        linkCode.setUserId(userId);
        linkCode.setApplicationId(applicationId);
        linkCode.setExpiresAt(LocalDateTime.now().plusMinutes(10));
        linkCode.setUsed(false);

        return linkCodeRepository.save(linkCode);
    }

    // ====================================================================
    // 2. WEBHOOK - TELEGRAMDAN KELGAN XABARNI QAYTA ISHLASH
    // ====================================================================

    /**
     * Telegram serverdan POST /api/telegram/webhook orqali kelgan
     * "update" obyektini qayta ishlaydi.
     *
     * Kutilayotgan holatlar:
     *  - "/start" -> salomlashish xabari yuboriladi
     *  - 6 xonali raqam -> kod tekshiriladi, bog'lanish yaratiladi
     *  - boshqa matn -> yordam xabari
     */
    @SuppressWarnings("unchecked")
    public void processUpdate(Map<String, Object> update) {
        Map<String, Object> message = (Map<String, Object>) update.get("message");
        if (message == null) return;

        Map<String, Object> chat = (Map<String, Object>) message.get("chat");
        String chatId = String.valueOf(chat.get("id"));
        String username = (String) chat.get("username");
        String text = String.valueOf(message.getOrDefault("text", "")).trim();

        if (text.equalsIgnoreCase("/start")) {
            sendRaw(chatId,
                "Assalomu alaykum! Sho'rchi 3-son Texnikumi bildirishnoma botiga xush kelibsiz.\n\n" +
                "Portalda ko'rsatilgan 6 xonali kodni shu yerga yuboring.");
            return;
        }

        if (text.matches("\\d{6}")) {
            handleLinkCode(text, chatId, username);
            return;
        }

        sendRaw(chatId, "Kodni to'g'ri kiriting (6 ta raqam) yoki /start bosing.");
    }

    private void handleLinkCode(String code, String chatId, String username) {
        Optional<LinkCode> found = linkCodeRepository.findByCodeAndUsedFalse(code);

        if (found.isEmpty() || found.get().getExpiresAt().isBefore(LocalDateTime.now())) {
            sendRaw(chatId, "Kod noto'g'ri yoki muddati tugagan. Portalda yangi kod oling.");
            return;
        }

        if (telegramLinkRepository.existsByTelegramChatId(chatId)) {
            sendRaw(chatId, "Bu Telegram akkaunt allaqachon boshqa foydalanuvchiga bog'langan.");
            return;
        }

        LinkCode linkCode = found.get();

        TelegramLink link = new TelegramLink();
        link.setUserId(linkCode.getUserId());
        link.setApplicationId(linkCode.getApplicationId());
        link.setTelegramChatId(chatId);
        link.setTelegramUsername(username);
        link.setStatus(TelegramLink.LinkStatus.ACTIVE);
        telegramLinkRepository.save(link);

        linkCode.setUsed(true);
        linkCodeRepository.save(linkCode);

        sendRaw(chatId, "✅ Muvaffaqiyatli ulandingiz! Endi tizimdagi yangiliklar shu yerga keladi.");
    }

    // ====================================================================
    // 3. XABAR YUBORISH (hodisalar uchun)
    // ====================================================================

    /**
     * userId bo'yicha bog'langan Telegram chatga xabar yuboradi.
     * Agar foydalanuvchi hali bog'lanmagan bo'lsa, hech nima qilmaydi
     * (xato tashlamaydi - notification ixtiyoriy funksiya).
     */
    public void notifyUser(Long userId, Notification.NotificationType type, String messageText) {
        telegramLinkRepository.findByUserIdAndStatus(userId, TelegramLink.LinkStatus.ACTIVE)
                .ifPresent(link -> sendAndLog(link, type, messageText));
    }

    public void notifyApplication(Long applicationId, Notification.NotificationType type, String messageText) {
        telegramLinkRepository.findByApplicationIdAndStatus(applicationId, TelegramLink.LinkStatus.ACTIVE)
                .ifPresent(link -> sendAndLog(link, type, messageText));
    }

    private void sendAndLog(TelegramLink link, Notification.NotificationType type, String messageText) {
        boolean success = sendRaw(link.getTelegramChatId(), messageText);

        Notification notification = new Notification();
        notification.setTelegramLinkId(link.getId());
        notification.setType(type);
        notification.setMessageText(messageText);
        notification.setStatus(success
                ? Notification.NotificationStatus.SENT
                : Notification.NotificationStatus.FAILED);
        notificationRepository.save(notification);
    }

    /**
     * Telegram Bot API ga to'g'ridan-to'g'ri HTTP so'rov.
     * POST https://api.telegram.org/bot<TOKEN>/sendMessage
     */
    private boolean sendRaw(String chatId, String text) {
        try {
            webClient().post()
                    .uri("/sendMessage")
                    .bodyValue(Map.of("chat_id", chatId, "text", text))
                    .retrieve()
                    .toBodilessEntity()
                    .block();
            return true;
        } catch (Exception e) {
            log.error("Telegram xabar yuborishda xato: chatId={}, error={}", chatId, e.getMessage());
            return false;
        }
    }

    // ====================================================================
    // 4. ADMIN BROADCAST (guruhga yoki hammaga)
    // ====================================================================

    public int broadcastToAll(String messageText) {
        var links = telegramLinkRepository.findByStatus(TelegramLink.LinkStatus.ACTIVE);
        int count = 0;
        for (TelegramLink link : links) {
            sendAndLog(link, Notification.NotificationType.ADMIN_BROADCAST, messageText);
            count++;
        }
        return count;
    }
}
