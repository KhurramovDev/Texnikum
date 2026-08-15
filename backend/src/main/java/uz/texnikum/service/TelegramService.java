package uz.texnikum.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import uz.texnikum.model.*;
import uz.texnikum.repository.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@Service
@RequiredArgsConstructor
@Slf4j
public class TelegramService {

    @Value("${telegram.bot.token}")
    private String botToken;

    @Value("${telegram.bot.username:shorchi3_bot}")
    private String botUsername;

    private final TelegramLinkRepository telegramLinkRepository;
    private final LinkCodeRepository linkCodeRepository;
    private final NotificationRepository notificationRepository;
    private final TeacherRepository teacherRepository;
    private final UserRepository userRepository;
    private final ObjectMapper objectMapper = new ObjectMapper();

    // In-memory conversation state for each chat
    private final Map<String, UserRegistrationSession> sessions = new ConcurrentHashMap<>();
    private long lastUpdateId = 0;

    public static class UserRegistrationSession {
        public String step; // "AWAITING_FIRST_NAME", "AWAITING_LAST_NAME", "AWAITING_CONTACT"
        public String firstName;
        public String lastName;
        public String phone;
        public LocalDateTime updatedAt = LocalDateTime.now();
    }

    private WebClient webClient() {
        return WebClient.builder()
                .baseUrl("https://api.telegram.org/bot" + botToken)
                .build();
    }

    /**
     * Long polling Telegram updates every 1.5 seconds.
     * Works both in local development and production without needing webhooks!
     */
    @Scheduled(fixedDelay = 1500, initialDelay = 3000)
    public void pollUpdates() {
        if (botToken == null || botToken.isBlank() || botToken.startsWith("YOUR_")) return;

        try {
            String response = webClient().get()
                    .uri(uriBuilder -> uriBuilder
                            .path("/getUpdates")
                            .queryParam("offset", lastUpdateId + 1)
                            .queryParam("timeout", 1)
                            .build())
                    .retrieve()
                    .bodyToMono(String.class)
                    .block();

            if (response == null) return;

            JsonNode root = objectMapper.readTree(response);
            if (!root.path("ok").asBoolean(false)) return;

            JsonNode result = root.path("result");
            if (result.isArray()) {
                for (JsonNode updateNode : result) {
                    long updateId = updateNode.path("update_id").asLong();
                    if (updateId > lastUpdateId) {
                        lastUpdateId = updateId;
                    }
                    @SuppressWarnings("unchecked")
                    Map<String, Object> updateMap = objectMapper.convertValue(updateNode, Map.class);
                    processUpdate(updateMap);
                }
            }
        } catch (Exception e) {
            // Silently log or ignore network hiccups
            log.trace("Telegram poll error: {}", e.getMessage());
        }
    }

    @SuppressWarnings("unchecked")
    public void processUpdate(Map<String, Object> update) {
        Map<String, Object> message = (Map<String, Object>) update.get("message");
        if (message == null) return;

        Map<String, Object> chat = (Map<String, Object>) message.get("chat");
        if (chat == null) return;

        String chatId = String.valueOf(chat.get("id"));
        String username = (String) chat.get("username");
        String text = String.valueOf(message.getOrDefault("text", "")).trim();

        // 1. Check if Contact card was shared via Telegram Button
        Map<String, Object> contact = (Map<String, Object>) message.get("contact");
        if (contact != null) {
            String phoneNumber = String.valueOf(contact.get("phone_number"));
            String contactFirstName = (String) contact.get("first_name");
            String contactLastName  = (String) contact.get("last_name");
            finishRegistration(chatId, username, phoneNumber, contactFirstName, contactLastName);
            return;
        }

        // 2. /start command
        if (text.equalsIgnoreCase("/start") || text.equalsIgnoreCase("/boshlash") || text.equalsIgnoreCase("start")) {
            startRegistration(chatId, username);
            return;
        }

        // 3. 6-digit link code from portal
        if (text.matches("\\d{6}")) {
            handleLinkCode(text, chatId, username);
            return;
        }

        // 4. Conversation state machine
        UserRegistrationSession session = sessions.get(chatId);
        if (session != null) {
            if ("AWAITING_FIRST_NAME".equals(session.step)) {
                if (text.length() < 2) {
                    sendRaw(chatId, "Iltimos, ismingizni to'liq kiriting:");
                    return;
                }
                session.firstName = text;
                session.step = "AWAITING_LAST_NAME";
                session.updatedAt = LocalDateTime.now();

                sendRaw(chatId, "Rahmat, <b>" + text + "</b>!\n\n2️⃣ <b>Endi familiyangizni kiriting:</b>");
                return;
            }

            if ("AWAITING_LAST_NAME".equals(session.step)) {
                if (text.length() < 2) {
                    sendRaw(chatId, "Iltimos, familiyangizni to'liq kiriting:");
                    return;
                }
                session.lastName = text;
                session.step = "AWAITING_CONTACT";
                session.updatedAt = LocalDateTime.now();

                sendContactRequest(chatId,
                    "Rahmat, <b>" + session.firstName + " " + session.lastName + "</b>!\n\n" +
                    "3️⃣ <b>Oxirgi qadam:</b> Pastdagi <b>«📱 Kontaktni ulashish»</b> tugmasini bosing yoki telefon raqamingizni yozing (masalan: <code>+998901234567</code>):");
                return;
            }

            if ("AWAITING_CONTACT".equals(session.step)) {
                String cleanPhone = text.replaceAll("[^0-9]", "");
                if (cleanPhone.length() >= 9) {
                    finishRegistration(chatId, username, text, session.firstName, session.lastName);
                    return;
                } else {
                    sendContactRequest(chatId,
                        "Iltimos, pastdagi <b>«📱 Kontaktni ulashish»</b> tugmasini bosing yoki to'g'ri telefon raqam kiriting:");
                    return;
                }
            }
        }

        // If phone number is directly sent
        String cleanPhone = text.replaceAll("[^0-9]", "");
        if (cleanPhone.length() >= 9) {
            finishRegistration(chatId, username, text, null, null);
            return;
        }

        // Default greeting if not in session
        startRegistration(chatId, username);
    }

    private void startRegistration(String chatId, String username) {
        UserRegistrationSession session = new UserRegistrationSession();
        session.step = "AWAITING_FIRST_NAME";
        sessions.put(chatId, session);

        sendRaw(chatId,
            "👋 <b>Assalomu alaykum!</b>\n" +
            "Sho'rchi 3-son Texnikumi rasmiy bildirishnoma botiga xush kelibsiz.\n\n" +
            "Tizimdan yangiliklar, dars jadvali va e'lonlarni qabul qilish uchun ro'yxatdan o'ting.\n\n" +
            "1️⃣ <b>Iltimos, ismingizni kiriting:</b>");
    }

    private void finishRegistration(String chatId, String username, String phoneNumber, String fName, String lName) {
        UserRegistrationSession session = sessions.remove(chatId);

        String firstName = fName != null && !fName.isBlank() ? fName : (session != null && session.firstName != null ? session.firstName : "");
        String lastName  = lName != null && !lName.isBlank() ? lName : (session != null && session.lastName != null ? session.lastName : "");

        if (!phoneNumber.startsWith("+") && !phoneNumber.startsWith("998")) {
            phoneNumber = "+" + phoneNumber;
        }

        // Save TelegramLink
        TelegramLink link = telegramLinkRepository.findByTelegramChatId(chatId)
                .orElse(new TelegramLink());

        link.setTelegramChatId(chatId);
        link.setTelegramUsername(username);
        link.setFirstName(firstName);
        link.setLastName(lastName);
        link.setPhone(phoneNumber);
        link.setStatus(TelegramLink.LinkStatus.ACTIVE);
        link.setLinkedAt(LocalDateTime.now());

        String clean = phoneNumber.replaceAll("[^0-9]", "");
        if (clean.length() > 9) clean = clean.substring(clean.length() - 9);

        // 1. Check if matches a Teacher
        List<Teacher> teachers = teacherRepository.findAll();
        for (Teacher t : teachers) {
            boolean phoneMatches = t.getPhone() != null && t.getPhone().replaceAll("[^0-9]", "").contains(clean);
            boolean nameMatches  = t.getFullName() != null && !firstName.isBlank() && t.getFullName().toLowerCase().contains(firstName.toLowerCase());

            if (phoneMatches || (nameMatches && !lastName.isBlank() && t.getFullName().toLowerCase().contains(lastName.toLowerCase()))) {
                t.setTelegramChatId(chatId);
                teacherRepository.save(t);
                if (t.getUser() != null) {
                    link.setUserId(t.getUser().getId());
                }
                break;
            }
        }

        // 2. Check if matches a Student / User
        if (link.getUserId() == null) {
            List<User> users = userRepository.findAll();
            for (User u : users) {
                if (u.getPhone() != null && u.getPhone().replaceAll("[^0-9]", "").contains(clean)) {
                    link.setUserId(u.getId());
                    break;
                }
            }
        }

        telegramLinkRepository.save(link);

        // Send confirmation and remove custom keyboard
        sendRawWithRemoveKeyboard(chatId,
            "🎉 <b>Tabriklaymiz" + (!firstName.isBlank() ? ", " + firstName + " " + lastName : "") + "!</b>\n" +
            "Sizning Telegram hisobingiz tizimga muvaffaqiyatli bog'landi.\n\n" +
            "📱 Telefon: <b>" + phoneNumber + "</b>\n" +
            "🆔 Chat ID: <code>" + chatId + "</code>\n\n" +
            "✅ Endi barcha muhim xabarlar va e'lonlar to'g'ridan-to'g'ri shu yerga yuboriladi.");
    }

    private void handleLinkCode(String code, String chatId, String username) {
        Optional<LinkCode> found = linkCodeRepository.findByCodeAndUsedFalse(code);

        if (found.isEmpty() || found.get().getExpiresAt().isBefore(LocalDateTime.now())) {
            sendRaw(chatId, "❌ Kod noto'g'ri yoki muddati tugagan. Portalda yangi kod oling.");
            return;
        }

        LinkCode linkCode = found.get();
        TelegramLink link = telegramLinkRepository.findByTelegramChatId(chatId)
                .orElse(new TelegramLink());

        link.setUserId(linkCode.getUserId());
        link.setApplicationId(linkCode.getApplicationId());
        link.setTelegramChatId(chatId);
        link.setTelegramUsername(username);
        link.setStatus(TelegramLink.LinkStatus.ACTIVE);
        link.setLinkedAt(LocalDateTime.now());
        telegramLinkRepository.save(link);

        if (linkCode.getUserId() != null) {
            teacherRepository.findByUserId(linkCode.getUserId()).ifPresent(t -> {
                t.setTelegramChatId(chatId);
                teacherRepository.save(t);
            });
        }

        linkCode.setUsed(true);
        linkCodeRepository.save(linkCode);

        sendRaw(chatId, "✅ <b>Muvaffaqiyatli ulandingiz!</b>\nEndi tizimdagi barcha bildirishnomalar shu yerga yetkaziladi.");
    }

    public LinkCode generateLinkCode(Long userId, Long applicationId) {
        String code = String.format("%06d", new Random().nextInt(1000000));
        LinkCode linkCode = new LinkCode();
        linkCode.setCode(code);
        linkCode.setUserId(userId);
        linkCode.setApplicationId(applicationId);
        linkCode.setExpiresAt(LocalDateTime.now().plusMinutes(15));
        linkCode.setUsed(false);
        return linkCodeRepository.save(linkCode);
    }

    public TelegramLink saveTelegramLink(Long userId, Long applicationId, String chatId, String username) {
        TelegramLink link = telegramLinkRepository.findByTelegramChatId(chatId)
                .orElse(new TelegramLink());
        link.setUserId(userId);
        link.setApplicationId(applicationId);
        link.setTelegramChatId(chatId);
        link.setTelegramUsername(username);
        link.setStatus(TelegramLink.LinkStatus.ACTIVE);
        return telegramLinkRepository.save(link);
    }

    public void notifyUser(Long userId, Notification.NotificationType type, String messageText) {
        if (userId == null) return;
        telegramLinkRepository.findByUserIdAndStatus(userId, TelegramLink.LinkStatus.ACTIVE)
                .ifPresent(link -> sendAndLog(link.getTelegramChatId(), link.getId(), type, messageText));

        teacherRepository.findByUserId(userId).ifPresent(t -> {
            if (t.getTelegramChatId() != null && !t.getTelegramChatId().isBlank()) {
                sendRaw(t.getTelegramChatId(), messageText);
            }
        });
    }

    public void notifyTeacher(Long teacherId, Notification.NotificationType type, String messageText) {
        if (teacherId == null) return;
        teacherRepository.findById(teacherId).ifPresent(t -> {
            if (t.getTelegramChatId() != null && !t.getTelegramChatId().isBlank()) {
                sendRaw(t.getTelegramChatId(), messageText);
            } else if (t.getUser() != null) {
                notifyUser(t.getUser().getId(), type, messageText);
            }
        });
    }

    public void notifyApplication(Long applicationId, Notification.NotificationType type, String messageText) {
        if (applicationId == null) return;
        telegramLinkRepository.findByApplicationIdAndStatus(applicationId, TelegramLink.LinkStatus.ACTIVE)
                .ifPresent(link -> sendAndLog(link.getTelegramChatId(), link.getId(), type, messageText));
    }

    private void sendAndLog(String chatId, Long linkId, Notification.NotificationType type, String messageText) {
        boolean success = sendRaw(chatId, messageText);
        Notification notification = new Notification();
        notification.setTelegramLinkId(linkId);
        notification.setType(type);
        notification.setMessageText(messageText);
        notification.setStatus(success ? Notification.NotificationStatus.SENT : Notification.NotificationStatus.FAILED);
        notificationRepository.save(notification);
    }

    public boolean sendRaw(String chatId, String text) {
        if (chatId == null || chatId.isBlank()) return false;
        try {
            webClient().post()
                    .uri("/sendMessage")
                    .bodyValue(Map.of("chat_id", chatId, "text", text, "parse_mode", "HTML"))
                    .retrieve()
                    .toBodilessEntity()
                    .block();
            return true;
        } catch (Exception e) {
            log.error("Telegram sendMessage error: chatId={}, error={}", chatId, e.getMessage());
            return false;
        }
    }

    public boolean sendContactRequest(String chatId, String text) {
        if (chatId == null || chatId.isBlank()) return false;
        try {
            Map<String, Object> keyboardBtn = Map.of("text", "📱 Kontaktni ulashish", "request_contact", true);
            Map<String, Object> replyMarkup = Map.of(
                    "keyboard", List.of(List.of(keyboardBtn)),
                    "resize_keyboard", true,
                    "one_time_keyboard", true
            );
            webClient().post()
                    .uri("/sendMessage")
                    .bodyValue(Map.of(
                            "chat_id", chatId,
                            "text", text,
                            "parse_mode", "HTML",
                            "reply_markup", replyMarkup
                    ))
                    .retrieve()
                    .toBodilessEntity()
                    .block();
            return true;
        } catch (Exception e) {
            log.error("Telegram sendContactRequest error: chatId={}, error={}", chatId, e.getMessage());
            return false;
        }
    }

    public boolean sendRawWithRemoveKeyboard(String chatId, String text) {
        if (chatId == null || chatId.isBlank()) return false;
        try {
            Map<String, Object> replyMarkup = Map.of("remove_keyboard", true);
            webClient().post()
                    .uri("/sendMessage")
                    .bodyValue(Map.of(
                            "chat_id", chatId,
                            "text", text,
                            "parse_mode", "HTML",
                            "reply_markup", replyMarkup
                    ))
                    .retrieve()
                    .toBodilessEntity()
                    .block();
            return true;
        } catch (Exception e) {
            log.error("Telegram sendRawWithRemoveKeyboard error: chatId={}, error={}", chatId, e.getMessage());
            return false;
        }
    }

    /**
     * Broadcast to targets: ALL, TEACHERS, STUDENTS
     * Iterates over all active linked telegram accounts and teachers!
     */
    public int broadcast(String messageText, String target) {
        Set<String> sentChatIds = new HashSet<>();
        int count = 0;

        boolean sendToTeachers = "ALL".equalsIgnoreCase(target) || "TEACHERS".equalsIgnoreCase(target);
        boolean sendToStudents = "ALL".equalsIgnoreCase(target) || "STUDENTS".equalsIgnoreCase(target);

        // 1. Teachers with telegramChatId
        if (sendToTeachers) {
            List<Teacher> teachers = teacherRepository.findAll();
            for (Teacher t : teachers) {
                String tgId = t.getTelegramChatId();
                if (tgId != null && !tgId.isBlank() && !sentChatIds.contains(tgId)) {
                    if (sendRaw(tgId, "📢 <b>Yangi bildirishnoma:</b>\n\n" + messageText)) {
                        sentChatIds.add(tgId);
                        count++;
                    }
                }
            }
        }

        // 2. TelegramLink registered accounts
        List<TelegramLink> links = telegramLinkRepository.findByStatus(TelegramLink.LinkStatus.ACTIVE);
        for (TelegramLink link : links) {
            String tgId = link.getTelegramChatId();
            if (tgId == null || tgId.isBlank() || sentChatIds.contains(tgId)) continue;

            boolean isTeacher = false;
            if (link.getUserId() != null) {
                var userOpt = userRepository.findById(link.getUserId());
                if (userOpt.isPresent() && userOpt.get().getRole() == User.Role.TEACHER) {
                    isTeacher = true;
                }
            }

            if ((isTeacher && sendToTeachers) || (!isTeacher && sendToStudents)) {
                if (sendRaw(tgId, "📢 <b>Yangi bildirishnoma:</b>\n\n" + messageText)) {
                    sentChatIds.add(tgId);
                    count++;

                    Notification notification = new Notification();
                    notification.setTelegramLinkId(link.getId());
                    notification.setType(Notification.NotificationType.ADMIN_BROADCAST);
                    notification.setMessageText(messageText);
                    notification.setStatus(Notification.NotificationStatus.SENT);
                    notificationRepository.save(notification);
                }
            }
        }

        return count;
    }

    public int broadcastToAll(String messageText) {
        return broadcast(messageText, "ALL");
    }

    public Map<String, Object> getFullStats() {
        long totalSent = notificationRepository.countByStatus(Notification.NotificationStatus.SENT);
        long sentToday = notificationRepository.countByStatusAndSentAtAfter(
                Notification.NotificationStatus.SENT,
                LocalDate.now().atStartOfDay()
        );

        long teachersLinkedCount = teacherRepository.findAll().stream()
                .filter(t -> t.getTelegramChatId() != null && !t.getTelegramChatId().isBlank())
                .count();

        long studentsLinkedCount = telegramLinkRepository.findAll().stream()
                .filter(l -> l.getStatus() == TelegramLink.LinkStatus.ACTIVE)
                .count();

        long totalLinked = teachersLinkedCount + studentsLinkedCount;

        return Map.of(
                "totalLinked", totalLinked,
                "studentsLinked", studentsLinkedCount,
                "teachersLinked", teachersLinkedCount,
                "sentToday", sentToday,
                "totalSent", totalSent
        );
    }
}
