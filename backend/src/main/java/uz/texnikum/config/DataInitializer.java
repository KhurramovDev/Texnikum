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
    private final TeacherRepository teacherRepository;
    private final LeaderRepository leaderRepository;

    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // Seed users/programs/announcements only once
        if (userRepository.count() == 0) {
            seedUsersAndPrograms();
        }

        // Always try to seed leaders and teachers independently
        seedLeaders();
        seedTeachers();
    }

    private void seedUsersAndPrograms() {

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
            {"Avtomobillarni ta'mirlash va texnik xizmat", "2 yil", "🚗", "65"},
            {"Tibbiyot texnologiyalari", "3 yil", "🏥", "55"},
            {"Veterinariya", "3 yil", "🐄", "50"},
            {"Tikuvchilik texnologiyasi", "2 yil", "🧵", "60"},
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
                .title("2025-2026 o'quv yiliga qabul boshlandi")
                .body("Sho'rchi 3-son Texnikumiga 2025-2026 o'quv yili uchun hujjat qabul qilish boshlandi. Barcha yo'nalishlarga ariza topshirishingiz mumkin.")
                .isPublic(true)
                .category("Qabul")
                .build());

        announcementRepository.save(Announcement.builder()
                .title("Yakuniy imtihon jadvali tasdiqlandi")
                .body("2024-2025 o'quv yili yakuniy imtihonlari 10-iyundan boshlanadi. Jadvalga rioya qiling.")
                .isPublic(false)
                .category("Muhim")
                .build());

        System.out.println("✅ Seed data loaded. Admin: admin@texnikum.uz / admin123 | Student: asilbek@texnikum.uz / student123");
    }

    private void seedLeaders() {
        if (leaderRepository.count() > 0) return;
        {
            Object[][] leaders = {
                // {fullName, role, phone, email, subject, bio, sortOrder}
                {
                    "Mamashukurov Almardан Qayumovich",
                    "Direktor",
                    "+998 91 582-54-45",
                    "direktor@texnikum.uz",
                    "Mehnat muhofazasi",
                    "Sho'rchi tuman 3-son Texnikumining direktori. Muassasa rivojlanishi va o'quv sifatini yuksaltirish bo'yicha faol mehnat qilmoqda.",
                    0
                },
                {
                    "Qarshiyev Bekzod Abduraimovich",
                    "O'quv ishlari bo'yicha direktor o'rinbosari",
                    "+998 91 746-12-87",
                    "uibdu@texnikum.uz",
                    "Fizika",
                    "O'quv ishlari bo'yicha direktor o'rinbosari. O'quv jarayonini tashkil etish va sifatini nazorat qilish bilan shug'ullanadi.",
                    1
                },
                {
                    "Xidirov Ergash Aliboevich",
                    "Moddiy-ma'muriy ishlari bo'yicha direktor o'rinbosari",
                    "+998 90 519-99-77",
                    "xidirov@texnikum.uz",
                    "Fizika",
                    "Moddiy-ma'muriy ishlari bo'yicha direktor o'rinbosari. Texnikumning moddiy-texnik bazasini boshqaradi.",
                    2
                },
                {
                    "Qarshiyev Yigitali Soataliyevich",
                    "Ko'p tarmoqli tayyorlash bo'yicha direktor o'rinbosari",
                    "+998 90 248-21-83",
                    "ktbdu@texnikum.uz",
                    "Avtomobil tuzilishi",
                    "Ko'p tarmoqli kasbiy tayyorlash bo'yicha direktor o'rinbosari. Amaliy ta'lim va dual ta'lim dasturlarini boshqaradi.",
                    3
                },
                {
                    "Bobomurativov Azamat Jumayevich",
                    "Yoshlar ishlar bo'yicha tarbiyachi (YoChT)",
                    "+998 90 249-63-34",
                    "yocht@texnikum.uz",
                    null,
                    "Yoshlar ishlari va tarbiya masalalari bo'yicha mas'ul. Talabalar faolligini oshirish uchun turli tadbirlar tashkil etadi.",
                    4
                },
                {
                    "Eshmurodov Axmat Normurodovich",
                    "Jismoniy tarbiya rahbari",
                    "+998 90 520-78-53",
                    "jt@texnikum.uz",
                    "Jismoniy tarbiya",
                    "Jismoniy tarbiya rahbari. Talabalar sport faoliyatini tashkil etadi.",
                    5
                },
                {
                    "Ashunov Sharofiddin Saparovich",
                    "Bosh buxgalter",
                    "+998 90 568-63-33",
                    "buxgalter@texnikum.uz",
                    null,
                    "Texnikumning moliyaviy hisobi va byudjetini boshqaradi.",
                    6
                },
                {
                    "Nurmatova Malohat Safarovna",
                    "Bo'lim mudiri",
                    "+998 91 232-13-40",
                    "bolim@texnikum.uz",
                    null,
                    "Texnikum bo'lim mudirligi vazifasini bajaradi.",
                    7
                },
                {
                    "Qarshiyeva Jamila Soataliyevna",
                    "Bo'lim mudiri",
                    "+998 90 248-10-79",
                    "bolim2@texnikum.uz",
                    "Elektronika va elektrotexnika asoslari",
                    "Texnikum bo'lim mudirligi vazifasini bajaradi. Elektronika va elektrotexnika fanlaridan dars beradi.",
                    8
                },
                {
                    "Babanov Mo'min Yaxshibo'yevich",
                    "Xo'jalik ishlari bo'yicha direktor o'rinbosari",
                    "+998 91 586-09-64",
                    "xibdu@texnikum.uz",
                    null,
                    "Xo'jalik ishlari bo'yicha direktor o'rinbosari. Texnikum binolari va xo'jalik infratuzilmasini boshqaradi.",
                    9
                },
            };

            for (Object[] l : leaders) {
                leaderRepository.save(Leader.builder()
                    .fullName((String)  l[0])
                    .role((String)      l[1])
                    .phone((String)     l[2])
                    .email((String)     l[3])
                    .subject((String)   l[4])
                    .bio((String)       l[5])
                    .sortOrder((Integer)l[6])
                    .build());
            }
            System.out.println("✅ Rahbariyat seed data yuklandi: " + leaders.length + " ta");
        }

    }

    private void seedTeachers() {
        if (teacherRepository.count() > 0) return;
        {
            Object[][] teachers = {
                // {fullName, position, subject, experience, education, category, phone, email, bio}
                {
                    "Abdullayeva Dilbar Eshbayevna",
                    "Matematika o'qituvchisi",
                    "Matematika",
                    "25 yil",
                    "Oliy",
                    "Oliy toifa",
                    "+998 90 266-78-81",
                    "d.abdullayeva@texnikum.uz",
                    "Matematika fani bo'yicha katta tajribaga ega fidoyi o'qituvchi."
                },
                {
                    "Eshmuratov Erkin Jumanazarovich",
                    "Matematika o'qituvchisi",
                    "Matematika",
                    "20 yil",
                    "Oliy",
                    "Birinchi toifa",
                    "+998 90 122-02-34",
                    "e.eshmuratov@texnikum.uz",
                    "Matematika va aniq fanlar bo'yicha ixtisoslashgan o'qituvchi."
                },
                {
                    "Xudoyberdiyev Abdujabbor",
                    "Matematika o'qituvchisi",
                    "Matematika",
                    "18 yil",
                    "Oliy",
                    "Birinchi toifa",
                    "+998 91 966-31-40",
                    "a.xudoyberdiyev@texnikum.uz",
                    "Matematika fanidan chuqur bilimga ega tajribali o'qituvchi."
                },
                {
                    "Mo'minov Soatmurot Bo'riyevich",
                    "Informatika o'qituvchisi",
                    "Informatika",
                    "15 yil",
                    "Oliy",
                    "Birinchi toifa",
                    "+998 91 906-48-23",
                    "s.mominov@texnikum.uz",
                    "Informatika va kompyuter texnologiyalari bo'yicha mutaxassis."
                },
                {
                    "Normurodova Zuhra Norquchqorovna",
                    "Informatika o'qituvchisi",
                    "Informatika",
                    "13 yil",
                    "Oliy",
                    "Birinchi toifa",
                    "+998 90 174-97-03",
                    "z.normurodova@texnikum.uz",
                    "Informatika fanidan amaliy ko'nikmalar berishga ixtisoslashgan."
                },
                {
                    "Sattarova Burixol Rahmanovna",
                    "O'zbek tili va adabiyot o'qituvchisi",
                    "O'zbek tili va adabiyoti",
                    "22 yil",
                    "Oliy",
                    "Oliy toifa",
                    "+998 91 516-02-74",
                    "b.sattarova@texnikum.uz",
                    "O'zbek tili va adabiyoti bo'yicha katta tajribaga ega metodist o'qituvchi."
                },
                {
                    "Usmanova Guljaхon Mamashukurovna",
                    "Tarix o'qituvchisi",
                    "Tarix",
                    "20 yil",
                    "Oliy",
                    "Oliy toifa",
                    null,
                    "g.usmanova@texnikum.uz",
                    "O'zbekiston tarixi va milliy qadriyatlar bo'yicha chuqur bilimga ega."
                },
                {
                    "Xafizov Sobirjon Yo'ldoshovich",
                    "Tarix o'qituvchisi",
                    "Tarix",
                    "19 yil",
                    "Oliy",
                    "Birinchi toifa",
                    "+998 90 568-47-82",
                    "s.xafizov@texnikum.uz",
                    "Tarix va ijtimoiyot fanlaridan ixtisoslashgan o'qituvchi."
                },
                {
                    "Esanov Abduvali Eshmamatovich",
                    "Ingliz tili o'qituvchisi",
                    "Ingliz tili",
                    "14 yil",
                    "Oliy",
                    "Birinchi toifa",
                    "+998 91 902-46-05",
                    "a.esanov@texnikum.uz",
                    "Ingliz tili bo'yicha zamonaviy metodlar asosida dars o'tadigan o'qituvchi."
                },
                {
                    "Xolbayeva Muxayyo Ismoilovna",
                    "Ingliz tili o'qituvchisi",
                    "Ingliz tili",
                    "11 yil",
                    "Oliy",
                    "Birinchi toifa",
                    null,
                    "m.xolbayeva@texnikum.uz",
                    "Ingliz tilidan kommunikativ usulda dars o'tadigan o'qituvchi."
                },
                {
                    "Allannazarova Gulxan Xasanovna",
                    "Fizika o'qituvchisi",
                    "Fizika",
                    "20 yil",
                    "Oliy",
                    "Oliy toifa",
                    "+998 91 967-54-14",
                    "g.allannazarova@texnikum.uz",
                    "Fizika fani bo'yicha laboratoriya tajribalari va amaliy ko'nikmalar beradi."
                },
                {
                    "Chutboyeva Dilfuza Xursanovna",
                    "Biologiya o'qituvchisi",
                    "Biologiya",
                    "18 yil",
                    "Oliy",
                    "Birinchi toifa",
                    "+998 91 982-33-75",
                    "d.chutboyeva@texnikum.uz",
                    "Biologiya va tibbiyot asoslari bo'yicha ixtisoslashgan o'qituvchi."
                },
                {
                    "Xolmatov Murodin Qarshiyevich",
                    "Kimyo o'qituvchisi",
                    "Kimyo",
                    "19 yil",
                    "Oliy",
                    "Birinchi toifa",
                    "+998 91 234-27-44",
                    "m.xolmatov@texnikum.uz",
                    "Kimyo fani bo'yicha eksperimental usullarda dars o'tadi."
                },
                {
                    "Muxiddinov Jamshid Jobborovich",
                    "Kompyuter grafika o'qituvchisi",
                    "Kompyuter grafikasi",
                    "15 yil",
                    "Oliy",
                    "Birinchi toifa",
                    "+998 91 967-38-31",
                    "j.muxiddinov@texnikum.uz",
                    "Kompyuter grafika va dizayn dasturlari bo'yicha mutaxassis."
                },
                {
                    "Turabov Ortiq Ergashevich",
                    "Kompyuter ta'miri o'qituvchisi",
                    "Kompyuter va ofis qurilmalarini ta'mirlash",
                    "16 yil",
                    "Oliy",
                    "Birinchi toifa",
                    "+998 90 644-97-81",
                    "o.turabov@texnikum.uz",
                    "Kompyuter qurilmalari va ofis texnikasini ta'mirlash bo'yicha ixtisoslashgan."
                },
                {
                    "Donayeva Gulnora Abduraxmonovna",
                    "Axborot xavfsizligi o'qituvchisi",
                    "Axborot xavfsizligi",
                    "14 yil",
                    "Oliy",
                    "Birinchi toifa",
                    "+998 91 237-02-25",
                    "g.donayeva@texnikum.uz",
                    "Axborot xavfsizligi va kiberxavfsizlik bo'yicha mutaxassis."
                },
                {
                    "Doniyarov Jabbor Abdullayevich",
                    "Buxgalteriya hisobi o'qituvchisi",
                    "Buxgalteriya hisobi",
                    "21 yil",
                    "Oliy",
                    "Oliy toifa",
                    "+998 91 576-46-70",
                    "j.doniyarov@texnikum.uz",
                    "Buxgalteriya hisobi va moliya bo'yicha katta tajribaga ega metodist."
                },
                {
                    "Nazarov Bobomurot Jabborovich",
                    "Iqtisodiyot o'qituvchisi",
                    "Iqtisodiy tahlil",
                    "22 yil",
                    "Oliy",
                    "Oliy toifa",
                    "+998 91 520-69-13",
                    "b.nazarov@texnikum.uz",
                    "Iqtisodiyot va iqtisodiy tahlil bo'yicha katta tajribaga ega o'qituvchi."
                },
                {
                    "Valiyev Bexzod Doniyarovich",
                    "Tadbirkorlik o'qituvchisi",
                    "Tadbirkorlik va biznes asoslari",
                    "12 yil",
                    "Oliy",
                    "Birinchi toifa",
                    "+998 90 100-11-96",
                    "b.valiyev@texnikum.uz",
                    "Tadbirkorlik, biznes va marketing bo'yicha amaliy bilimlar beradi."
                },
                {
                    "Jo'raqulova Halima Jabbarovna",
                    "Tikuvchilik texnologiyasi o'qituvchisi",
                    "Tikuvchilik texnologiyasi",
                    "20 yil",
                    "Oliy",
                    "Oliy toifa",
                    null,
                    "h.joraqulova@texnikum.uz",
                    "Tikuvchilik texnologiyasi va kiyim dizayni bo'yicha mutaxassis."
                },
                {
                    "Ergashov Mavlon Turdaliyevich",
                    "Tikuvchilik o'qituvchisi",
                    "Tikuvchilik materialshunoslik",
                    "16 yil",
                    "Oliy",
                    "Birinchi toifa",
                    "+998 91 906-14-07",
                    "m.ergashov@texnikum.uz",
                    "Tikuvchilik materialshunoslik va amaliy tikuvchilik bo'yicha o'qituvchi."
                },
                {
                    "Umiruzaqov Zarifjon Olimjonovich",
                    "Tikuvchilik o'qituvchisi",
                    "Tikuvchilik texnologiyasi",
                    "11 yil",
                    "Oliy",
                    "Ikkinchi toifa",
                    "+998 90 905-55-08",
                    "z.umiruzaqov@texnikum.uz",
                    "Tikuvchilik texnologiyasi amaliy mashg'ulotlarini olib boradi."
                },
                {
                    "Qurbonov Shavkat Chariyevich",
                    "Avtomobil o'qituvchisi",
                    "Avtomobil tuzilishi",
                    "27 yil",
                    "Oliy",
                    "Oliy toifa",
                    "+998 91 586-13-34",
                    "sh.qurbonov@texnikum.uz",
                    "Avtomobil tuzilishi va ta'miri bo'yicha katta tajribaga ega usta o'qituvchi."
                },
                {
                    "Ulug'berdiyev Ilhom Xolmurodovich",
                    "Yo'l harakati qoidalari o'qituvchisi",
                    "Yo'l harakati qoidalari",
                    "12 yil",
                    "Oliy",
                    "Birinchi toifa",
                    "+998 90 521-32-55",
                    "i.ulugberdiyev@texnikum.uz",
                    "Yo'l harakati qoidalari va xavfsiz haydovchilik bo'yicha mutaxassis."
                },
                {
                    "Normurodov Ilhom Norquchqorovich",
                    "Elektronika o'qituvchisi",
                    "Hisoblash va mikroprotsessor asoslari",
                    "15 yil",
                    "Oliy",
                    "Birinchi toifa",
                    "+998 90 568-86-87",
                    "i.normurodov@texnikum.uz",
                    "Mikroprotsessorlar va raqamli elektronika bo'yicha ixtisoslashgan o'qituvchi."
                },
                {
                    "Melimatov Sirojiddin Saydullayevich",
                    "Jismoniy tarbiya o'qituvchisi",
                    "Jismoniy tarbiya",
                    "12 yil",
                    "Oliy",
                    "Ikkinchi toifa",
                    null,
                    "s.melimatov@texnikum.uz",
                    "Jismoniy tarbiya va sport mashg'ulotlarini olib boradi."
                },
                {
                    "Muminova Javxar Choriyevna",
                    "Psixolog-o'qituvchi",
                    "Psixologiya",
                    "12 yil",
                    "Oliy",
                    "Birinchi toifa",
                    null,
                    "j.muminova@texnikum.uz",
                    "Talabalar psixologiyasi va kasbiy yo'naltirish bo'yicha ixtisoslashgan mutaxassis."
                },
                {
                    "Xasanov Altibay Abduraxmonovich",
                    "YChT o'qituvchisi",
                    "Yengil chizma texnikasi",
                    "25 yil",
                    "Oliy",
                    "Oliy toifa",
                    "+998 91 235-02-66",
                    "a.xasanov@texnikum.uz",
                    "Yengil chizma texnikasi bo'yicha katta tajribaga ega o'qituvchi."
                },
                {
                    "Sherqobilov Muxtor Baxtiyorovich",
                    "Harbiy tayyorlik o'qituvchisi",
                    "Chaqiriqgacha harbiy ta'lim",
                    "10 yil",
                    "Oliy",
                    "Birinchi toifa",
                    "+998 90 926-02-42",
                    "m.sherqobilov@texnikum.uz",
                    "Harbiy tayyorlik va mudofaa fanlari bo'yicha o'qituvchi."
                },
            };

            for (Object[] t : teachers) {
                teacherRepository.save(Teacher.builder()
                    .fullName((String)  t[0])
                    .position((String)  t[1])
                    .subject((String)   t[2])
                    .experience((String)t[3])
                    .education((String) t[4])
                    .category((String)  t[5])
                    .phone((String)     t[6])
                    .email((String)     t[7])
                    .bio((String)       t[8])
                    .build());
            }
            System.out.println("✅ O'qituvchilar seed data yuklandi: " + teachers.length + " ta");
        }
    }
}
