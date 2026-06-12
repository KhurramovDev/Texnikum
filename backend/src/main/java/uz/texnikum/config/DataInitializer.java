package uz.texnikum.config;

import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import uz.texnikum.model.*;
import uz.texnikum.repository.*;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final ProgramRepository programRepository;
    private final AnnouncementRepository announcementRepository;

    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // Seed only if DB is empty
        if (userRepository.count() > 0) return;

        // Admin user
        User admin = userRepository.save(User.builder()
                .fullName("Administrator")
                .email("admin@texnikum.uz")
                .passwordHash(passwordEncoder.encode("admin123"))
                .role(User.Role.ADMIN)
                .phone("+998752340001")
                .build());

        // Student user
        User studentUser = userRepository.save(User.builder()
                .fullName("Abdullayev Asilbek Nematovich")
                .email("asilbek@texnikum.uz")
                .passwordHash(passwordEncoder.encode("student123"))
                .role(User.Role.STUDENT)
                .phone("+998901234567")
                .build());

        studentRepository.save(Student.builder()
                .user(studentUser)
                .studentCode("TX-2021-0142")
                .groupName("IT-21")
                .enrollmentYear(2021)
                .build());

        // Programs
        String[][] programs = {
            {"Axborot texnologiyalari", "3 yil", "💻", "120"},
            {"Iqtisodiyot va buxgalteriya", "3 yil", "📊", "95"},
            {"Qurilish va arxitektura", "3 yil", "🏗️", "80"},
            {"Elektr texnikasi", "2 yil", "⚡", "70"},
            {"Avtomobilsozlik", "2 yil", "🚗", "65"},
            {"Tibbiyot texnologiyalari", "3 yil", "🏥", "55"},
            {"Turizm va mehmonxona biznesi", "2 yil", "✈️", "60"},
            {"Pazandachilik va oziq-ovqat", "2 yil", "🍽️", "50"},
        };

        for (String[] p : programs) {
            programRepository.save(Program.builder()
                    .name(p[0])
                    .duration(p[1])
                    .icon(p[2])
                    .studentCount(Integer.parseInt(p[3]))
                    .description("Ushbu yo'nalish bo'yicha zamonaviy kasb-hunar ta'limi beriladi.")
                    .build());
        }

        // Announcements
        announcementRepository.save(Announcement.builder()
                .title("2024-2025 o'quv yiliga qabul boshlandi")
                .body("Sho'rchi 3-son Texnikumiga 2024-2025 o'quv yili uchun hujjat qabul qilish boshlandi.")
                .isPublic(true)
                .category("Qabul")
                .build());

        announcementRepository.save(Announcement.builder()
                .title("Yakuniy imtihon jadvali tasdiqlandi")
                .body("2023-2024 o'quv yili yakuniy imtihonlari 10-iyundan boshlanadi.")
                .isPublic(false)
                .category("Muhim")
                .build());

        System.out.println("✅ Seed data loaded. Admin: admin@texnikum.uz / admin123 | Student: asilbek@texnikum.uz / student123");
    }
}
