package uz.texnikum.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "teachers")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Teacher {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id")
    @JsonIgnore
    private User user;

    // Frontend uchun qulay computed field'lar (User objectini ochiq qilmasdan)
    @Transient
    @JsonProperty("hasAccount")
    public boolean isHasAccount() { return user != null; }

    @Transient
    @JsonProperty("userId")
    public Long getUserId() { return user != null ? user.getId() : null; }

    @Transient
    @JsonProperty("userEmail")
    public String getUserEmail() { return user != null ? user.getEmail() : null; }

    @Column(nullable = false)
    private String fullName;        // Ism-familiya

    private String position;        // Lavozim (masalan: "Matematika o'qituvchisi")

    private String subject;         // Fan nomi

    private String experience;      // Tajriba (masalan: "15 yil")

    private String education;       // Ma'lumot (masalan: "Oliy")

    private String category;        // Toifa (masalan: "Oliy toifa", "Birinchi toifa")

    private String phone;           // Telefon raqami

    private String email;           // Email manzil

    @Column(columnDefinition = "TEXT")
    private String bio;             // Qisqacha tarjimai hol

    private String photoUrl;        // Dumaloq rasm URL

    @Builder.Default
    private String status = "ACTIVE"; // ACTIVE, INACTIVE

    /**
     * FAN_OQITUVCHISI — email+parol bilan tizimga kiradi, davomat oladi.
     * BOSHQA          — faqat ro'yxatda (zavuch, direktor va h.k.), loginsiz.
     */
    @Builder.Default
    @Column(name = "teacher_type")
    private String teacherType = "BOSHQA";

    @Column(name = "telegram_chat_id")
    private String telegramChatId;  // Telegram Chat ID bildirishnomalar uchun
}
