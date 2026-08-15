-- ═══════════════════════════════════════════════════
-- RAHBARIYAT (Sho'rchi 3-son Politexnikumi)
-- Manba: Sho`rchi_3_son_politexnikumi_zam_direktorlar doc
-- ═══════════════════════════════════════════════════
DELETE FROM leaders;

INSERT INTO leaders (full_name, role, phone, email, subject, bio, sort_order) VALUES
('Mamashukurov Almardан Qayumovich', 'Direktor', '+998 91 582-54-45', 'direktor@texnikum.uz', 'Mehnat muhofazasi', 'Sho''rchi tuman 3-son Texnikumining direktori. Muassasa rivojlanishi va o''quv sifatini yuksaltirish bo''yicha faol mehnat qilmoqda.', 0),
('Qarshiyev Bekzod Abduraimovich', 'O''quv ishlari bo''yicha direktor o''rinbosari (UIBDU)', '+998 91 746-12-87', 'uibdu@texnikum.uz', 'Fizika', 'O''quv ishlari bo''yicha direktor o''rinbosari. O''quv jarayonini tashkil etish va sifatini nazorat qilish bilan shug''ullanadi.', 1),
('Xidirov Ergash Aliboevich', 'Moddiy-ma''muriy ishlari bo''yicha direktor o''rinbosari (MMIBDU)', '+998 90 519-99-77', 'xidirov@texnikum.uz', 'Fizika', 'Moddiy-ma''muriy ishlari bo''yicha direktor o''rinbosari. Texnikumning moddiy-texnik bazasini boshqaradi.', 2),
('Qarshiyev Yigitali Soataliyevich', 'Ko''p tarmoqli tayyorlash bo''yicha direktor o''rinbosari (KTBDU)', '+998 90 248-21-83', 'ktbdu@texnikum.uz', 'Avtomobil tuzilishi', 'Ko''p tarmoqli kasbiy tayyorlash bo''yicha direktor o''rinbosari. Amaliy ta''lim va dual ta''lim dasturlarini boshqaradi.', 3),
('Ulug''berdiyev Ilhom Xolmurodovich', 'Ko''p tarmoqli tayyorlash bo''yicha direktor o''rinbosari', '+998 90 521-32-55', 'ulugberdiyev@texnikum.uz', 'Yo''l harakati qoidalari', 'Ko''p tarmoqli kasbiy tayyorlash bo''yicha direktor o''rinbosari. Texnikumda yo''l harakati qoidalari fanidan ham dars beradi.', 4),
('Bobomurativov Azamat Jumayevich', 'Yoshlar ishlari bo''yicha tarbiyachi (YoChT)', '+998 90 249-63-34', 'yocht@texnikum.uz', null, 'Yoshlar ishlari va tarbiya masalalari bo''yicha mas''ul. Talabalar faolligini oshirish uchun turli tadbirlar tashkil etadi.', 5),
('Eshmurodov Axmat Normurodovich', 'Jismoniy tarbiya rahbari', '+998 90 520-78-53', 'jt@texnikum.uz', 'Jismoniy tarbiya', 'Jismoniy tarbiya rahbari. Talabalar sport faoliyatini tashkil etadi.', 6),
('Ashunov Sharofiddin Saparovich', 'Bosh buxgalter', '+998 90 568-63-33', 'buxgalter@texnikum.uz', null, 'Texnikumning moliyaviy hisobi va byudjetini boshqaradi.', 7),
('Nurmatova Malohat Safarovna', 'Bo''lim mudiri', '+998 91 232-13-40', 'bolim@texnikum.uz', null, 'Texnikum bo''lim mudirligi vazifasini bajaradi.', 8),
('Qarshiyeva Jamila Soataliyevna', 'Bo''lim mudiri', '+998 90 248-10-79', 'bolim2@texnikum.uz', 'Elektronika va elektrotexnika asoslari', 'Texnikum bo''lim mudirligi vazifasini bajaradi. Elektronika va elektrotexnika fanlaridan dars beradi.', 9),
('Babanov Mo''min Yaxshibo''yevich', 'Xo''jalik ishlari bo''yicha direktor o''rinbosari (XIBDU)', '+998 91 586-09-64', 'xibdu@texnikum.uz', null, 'Xo''jalik ishlari bo''yicha direktor o''rinbosari. Texnikum binolari va xo''jalik infratuzilmasini boshqaradi.', 10);

-- ═══════════════════════════════════════════════════
-- O'QITUVCHILAR (Sho'rchi 3-son Politexnikumi 2025-2026)
-- Manba: O'qituvchilar_to'g'risida_lotincha_2025_2026 xls
-- ═══════════════════════════════════════════════════
DELETE FROM teachers;

INSERT INTO teachers (full_name, position, subject, experience, education, category, phone, email, bio) VALUES
('Mamashukurov Almardан Qayumovich', 'Direktor', 'Mehnat muhofazasi', '20 yil', 'Oliy', 'Oliy toifa', '+998 91 582-54-45', 'direktor@texnikum.uz', 'Texnikum direktori, Mehnat muhofazasi fanidan dars beradi.'),
('Qarshiyev Bekzod Abduraimovich', 'O''quv ishlari bo''yicha direktor o''rinbosari', 'Fizika', '20 yil', 'Oliy', 'Oliy toifa', '+998 91 746-12-87', 'uibdu@texnikum.uz', 'O''quv ishlari bo''yicha direktor o''rinbosari, Fizika fanidan dars beradi.'),
('Xidirov Ergash Aliboevich', 'Moddiy-ma''muriy ishlari bo''yicha direktor o''rinbosari', 'Fizika', '18 yil', 'Oliy', 'Birinchi toifa', '+998 90 519-99-77', 'xidirov@texnikum.uz', 'Moddiy-ma''muriy ishlari bo''yicha direktor o''rinbosari, Fizika fanidan dars beradi.'),
('Qarshiyev Yigitali Soataliyevich', 'Ko''p tarmoqli tayyorlash bo''yicha direktor o''rinbosari', 'Avtomobil tuzilishi', '18 yil', 'Oliy', 'Birinchi toifa', '+998 90 248-21-83', 'ktbdu@texnikum.uz', 'Ko''p tarmoqli kasbiy tayyorlash bo''yicha direktor o''rinbosari, Avtomobil tuzilishi fanidan dars beradi.'),
('Bobomurativov Azamat Jumayevich', 'Yoshlar ishlari bo''yicha tarbiyachi', 'YoChT', '15 yil', 'Oliy', 'Birinchi toifa', '+998 90 249-63-34', 'yocht@texnikum.uz', 'Yoshlar ishlari bo''yicha tarbiyachi.'),
('Eshmurodov Axmat Normurodovich', 'Jismoniy tarbiya rahbari', 'Jismoniy tarbiya', '25 yil', 'Oliy', 'Oliy toifa', '+998 90 520-78-53', 'jt@texnikum.uz', 'Jismoniy tarbiya rahbari.'),
('Mengboyev Zamonali Xolmirzayevich', 'Katta usta', null, '15 yil', 'O''rta maxsus', 'Ikkinchi toifa', '+998 91 511-88-99', null, 'Ishlab chiqarish ta''limi ustasi.'),
('Shuqurov Mamatmurod', 'Ishlab chiqarish ta''limi ustasi (ICHTU)', null, '30 yil', 'O''rta maxsus', 'Birinchi toifa', '+998 91 579-57-44', null, 'Ishlab chiqarish ta''limi ustasi.'),
('Daniyarov Nuritdin Usmanovich', 'Ishlab chiqarish ta''limi ustasi (ICHTU)', null, '35 yil', 'O''rta maxsus', 'Birinchi toifa', '+998 91 909-03-83', null, 'Ishlab chiqarish ta''limi ustasi.'),
('Ermatov Yo''ldosh Ergashovich', 'Ishlab chiqarish ta''limi ustasi (ICHTU)', null, '30 yil', 'O''rta maxsus', 'Birinchi toifa', '+998 90 246-73-20', null, 'Ishlab chiqarish ta''limi ustasi.'),
('Shoyimov Urol Qarshiyevich', 'Ishlab chiqarish ta''limi ustasi (ICHTU)', 'Tikuvchilik materialshunoslik', '18 yil', 'Oliy', 'Birinchi toifa', '+998 91 514-59-85', null, 'Tikuvchilik materialshunoslik bo''yicha usta-o''qituvchi.'),
('Begmatov Olimjon Mengnorovich', 'Ishlab chiqarish ta''limi ustasi (ICHTU)', 'Tikuv-trikotaj ishlab chiqarish texnologiyasi', '22 yil', 'Oliy', 'Birinchi toifa', '+998 91 239-46-57', null, 'Tikuv-trikotaj ishlab chiqarish texnologiyasi bo''yicha usta.'),
('Adliyev Ural Turoqulovich', 'Ishlab chiqarish ta''limi ustasi (ICHTU)', null, '20 yil', 'Oliy', 'Ikkinchi toifa', '+998 90 522-58-68', null, 'Ishlab chiqarish ta''limi ustasi.'),
('Nurmatova Malohat Safarovna', 'Bo''lim mudiri', null, '12 yil', 'Oliy', 'Birinchi toifa', '+998 91 232-13-40', null, 'Texnikum bo''lim mudiri.'),
('Qarshiyeva Jamila Soataliyevna', 'Bo''lim mudiri', 'Elektronika va elektrotexnika asoslari', '20 yil', 'Oliy', 'Birinchi toifa', '+998 90 248-10-79', null, 'Elektronika va elektrotexnika asoslari fanidan dars beradi.'),
('Abdullayeva Dilbar Eshbayevna', 'O''qituvchi', 'Matematika', '25 yil', 'Oliy', 'Oliy toifa', '+998 90 266-78-81', 'd.abdullayeva@texnikum.uz', 'Matematika fani bo''yicha katta tajribaga ega fidoyi o''qituvchi.'),
('Eshmuratov Erkin Jumanazarovich', 'O''qituvchi', 'Matematika', '20 yil', 'Oliy', 'Birinchi toifa', '+998 90 122-02-34', null, 'Matematika va aniq fanlar bo''yicha ixtisoslashgan o''qituvchi.'),
('Xudoyberdiyev Abdujabbor', 'O''qituvchi', 'Matematika', '18 yil', 'Oliy', 'Birinchi toifa', '+998 91 966-31-40', null, 'Matematika fanidan chuqur bilimga ega tajribali o''qituvchi.'),
('Mo''minov Soatmurot Bo''riyevich', 'O''qituvchi', 'Informatika', '15 yil', 'Oliy', 'Birinchi toifa', '+998 91 906-48-23', null, 'Informatika va kompyuter texnologiyalari bo''yicha mutaxassis.'),
('Normurodova Zuhra Norquchqorovna', 'O''qituvchi', 'Informatika', '13 yil', 'Oliy', 'Birinchi toifa', '+998 90 174-97-03', null, 'Informatika fanidan amaliy ko''nikmalar berishga ixtisoslashgan.'),
('Sattarova Burixol Rahmanovna', 'O''qituvchi', 'O''zbek tili va adabiyoti', '22 yil', 'Oliy', 'Oliy toifa', '+998 91 516-02-74', null, 'O''zbek tili va adabiyoti bo''yicha katta tajribaga ega metodist o''qituvchi.'),
('Melimatov Sirojiddin Saydullayevich', 'O''qituvchi', 'Jismoniy tarbiya', '12 yil', 'Oliy', 'Ikkinchi toifa', null, null, 'Jismoniy tarbiya va sport mashg''ulotlarini olib boradi.'),
('Usmanova Guljaхon Mamashukurovna', 'O''qituvchi', 'Tarix', '20 yil', 'Oliy', 'Oliy toifa', null, null, 'O''zbekiston tarixi va milliy qadriyatlar bo''yicha chuqur bilimga ega.'),
('Xafizov Sobirjon Yo''ldoshovich', 'O''qituvchi', 'Tarix', '19 yil', 'Oliy', 'Birinchi toifa', '+998 90 568-47-82', null, 'Tarix va ijtimoiyot fanlaridan ixtisoslashgan o''qituvchi.'),
('Xujanjazarov Xolmurod Xushbaqovich', 'O''qituvchi', 'Tarix', '14 yil', 'Oliy', 'Birinchi toifa', '+998 91 905-57-58', null, 'Tarix fanidan dars beruvchi o''qituvchi.'),
('Esanov Abduvali Eshmamatovich', 'O''qituvchi', 'Ingliz tili', '14 yil', 'Oliy', 'Birinchi toifa', '+998 91 902-46-05', null, 'Ingliz tili bo''yicha zamonaviy metodlar asosida dars o''tadigan o''qituvchi.'),
('Xolbayeva Muxayyo Ismoilovna', 'O''qituvchi', 'Ingliz tili', '11 yil', 'Oliy', 'Birinchi toifa', null, null, 'Ingliz tilidan kommunikativ usulda dars o''tadigan o''qituvchi.'),
('Xasanov Altibay Abduraxmonovich', 'O''qituvchi', 'Yengil chizma texnikasi (YChT)', '25 yil', 'Oliy', 'Oliy toifa', '+998 91 235-02-66', null, 'Yengil chizma texnikasi bo''yicha katta tajribaga ega o''qituvchi.'),
('Chutboyeva Dilfuza Xursanovna', 'O''qituvchi', 'Biologiya', '18 yil', 'Oliy', 'Birinchi toifa', '+998 91 982-33-75', null, 'Biologiya va tibbiyot asoslari bo''yicha ixtisoslashgan o''qituvchi.'),
('Xolmatov Murodin Qarshiyevich', 'O''qituvchi', 'Kimyo', '19 yil', 'Oliy', 'Birinchi toifa', '+998 91 234-27-44', null, 'Kimyo fani bo''yicha eksperimental usullarda dars o''tadi.'),
('Allannazarova Gulxan Xasanovna', 'O''qituvchi', 'Fizika', '20 yil', 'Oliy', 'Oliy toifa', '+998 91 967-54-14', null, 'Fizika fani bo''yicha laboratoriya tajribalari va amaliy ko''nikmalar beradi.'),
('Muminova Javxar Choriyevna', 'O''qituvchi', 'Psixologiya', '12 yil', 'Oliy', 'Birinchi toifa', null, null, 'Talabalar psixologiyasi va kasbiy yo''naltirish bo''yicha ixtisoslashgan mutaxassis.'),
('Muxiddinov Jamshid Jobborovich', 'O''qituvchi', 'Kompyuter grafikasi', '15 yil', 'Oliy', 'Birinchi toifa', '+998 91 967-38-31', null, 'Kompyuter grafika va dizayn dasturlari bo''yicha mutaxassis.'),
('Turabov Ortiq Ergashevich', 'O''qituvchi', 'Kompyuter va ofis qurilmalarini ta''mirlash', '16 yil', 'Oliy', 'Birinchi toifa', '+998 90 644-97-81', null, 'Kompyuter qurilmalari va ofis texnikasini ta''mirlash bo''yicha ixtisoslashgan.'),
('Qurbonov Shavkat Chariyevich', 'O''qituvchi', 'Avtomobil tuzilishi', '27 yil', 'Oliy', 'Oliy toifa', '+998 91 586-13-34', null, 'Avtomobil tuzilishi va ta''miri bo''yicha katta tajribaga ega usta o''qituvchi.'),
('Ergashov Mavlon Turdaliyevich', 'O''qituvchi', 'Tikuvchilik materialshunoslik', '16 yil', 'Oliy', 'Birinchi toifa', '+998 91 906-14-07', null, 'Tikuvchilik materialshunoslik va amaliy tikuvchilik bo''yicha o''qituvchi.'),
('Ulug''berdiyev Ilhom Xolmurodovich', 'O''qituvchi', 'Yo''l harakati qoidalari', '12 yil', 'Oliy', 'Birinchi toifa', '+998 90 521-32-55', null, 'Yo''l harakati qoidalari va xavfsiz haydovchilik bo''yicha mutaxassis.'),
('Normurodov Ilhom Norquchqorovich', 'O''qituvchi', 'Hisoblash va mikroprotsessor asoslari', '15 yil', 'Oliy', 'Birinchi toifa', '+998 90 568-86-87', null, 'Mikroprotsessorlar va raqamli elektronika bo''yicha ixtisoslashgan o''qituvchi.'),
('Donayeva Gulnora Abduraxmonovna', 'O''qituvchi', 'Axborot xavfsizligi', '14 yil', 'Oliy', 'Birinchi toifa', '+998 91 237-02-25', null, 'Axborot xavfsizligi va kiberxavfsizlik bo''yicha mutaxassis.'),
('Doniyarov Jabbor Abdullayevich', 'O''qituvchi', 'Buxgalteriya hisobi', '21 yil', 'Oliy', 'Oliy toifa', '+998 91 576-46-70', null, 'Buxgalteriya hisobi va moliya bo''yicha katta tajribaga ega metodist.'),
('Nazarov Bobomurot Jabborovich', 'O''qituvchi', 'Iqtisodiy tahlil', '22 yil', 'Oliy', 'Oliy toifa', '+998 91 520-69-13', null, 'Iqtisodiyot va iqtisodiy tahlil bo''yicha katta tajribaga ega o''qituvchi.'),
('Valiyev Bexzod Doniyarovich', 'O''qituvchi', 'Tadbirkorlik va biznes asoslari', '12 yil', 'Oliy', 'Birinchi toifa', '+998 90 100-11-96', null, 'Tadbirkorlik, biznes va marketing bo''yicha amaliy bilimlar beradi.'),
('Shoximardonov Baxrom Farxodovich', 'O''qituvchi', 'Iqtisodiyot nazariyasi', '20 yil', 'Oliy', 'Birinchi toifa', '+998 91 576-08-71', null, 'Iqtisodiyot nazariyasi bo''yicha tajribali o''qituvchi.'),
('Jo''raqulova Halima Jabbarovna', 'O''qituvchi', 'Tikuvchilik texnologiyasi', '20 yil', 'Oliy', 'Oliy toifa', null, null, 'Tikuvchilik texnologiyasi va kiyim dizayni bo''yicha mutaxassis.'),
('Abdullayev Sherzod A''zam o''g''li', 'O''qituvchi', 'Buxgalteriya hisobi', '10 yil', 'Oliy', 'Ikkinchi toifa', '+998 90 188-54-58', null, 'Buxgalteriya hisobi fanidan dars beruvchi o''qituvchi.'),
('Xursanov Murod Eshanqulovich', 'O''qituvchi', 'Pul muomalasi va kredit', '12 yil', 'Oliy', 'Birinchi toifa', '+998 91 910-09-09', null, 'Pul muomalasi va kredit bo''yicha o''qituvchi.'),
('Jumayev Muzaffar Turdimurativovich', 'O''qituvchi', 'Axborot xavfsizligi', '10 yil', 'Oliy', 'Ikkinchi toifa', '+998 90 940-07-88', null, 'Axborot xavfsizligi fanidan dars beruvchi o''qituvchi.'),
('Sherqobilov Muxtor Baxtiyorovich', 'O''qituvchi', 'Chaqiriqgacha harbiy ta''lim', '10 yil', 'Oliy', 'Birinchi toifa', '+998 90 926-02-42', null, 'Harbiy tayyorlik va mudofaa fanlari bo''yicha o''qituvchi.'),
('Umiruzaqov Zarifjon Olimjonovich', 'O''qituvchi', 'Tikuvchilik texnologiyasi', '11 yil', 'Oliy', 'Ikkinchi toifa', '+998 90 905-55-08', null, 'Tikuvchilik texnologiyasi amaliy mashg''ulotlarini olib boradi.'),
('Narqulov Chari Mengbayevich', 'O''qituvchi', 'Falsafiy fanlar', '12 yil', 'Oliy', 'Ikkinchi toifa', '+998 91 163-91-97', null, 'Falsafiy fanlardan dars beruvchi o''qituvchi (o''rinbosar).'),
('Kenjayeva Dilorom Xudoyberdiyevna', 'O''qituvchi', 'Rus tili', '30 yil', 'Oliy', 'Birinchi toifa', null, null, 'Rus tili fanidan dars beruvchi tajribali o''qituvchi (o''rinbosar).'),
('Bobonarazova Adolat Usmonovna', 'O''qituvchi', 'Sog''lom turmush tarzi asoslari', '15 yil', 'Oliy', 'Birinchi toifa', '+998 91 588-11-49', null, 'Sog''lom turmush tarzi asoslari bo''yicha o''qituvchi (o''rinbosar).'),
('Valiyeva Uraz Mamadiyevna', 'O''qituvchi', 'O''zbek tili va adabiyoti', '32 yil', 'Oliy', 'Oliy toifa', '+998 91 909-38-27', null, 'O''zbek tili va adabiyoti fanidan katta tajribaga ega o''qituvchi (o''rinbosar).'),
('Abdullayeva Matluба Eshbayevna', 'O''qituvchi', 'DTIYU', '20 yil', 'Oliy', 'Birinchi toifa', '+998 91 901-45-63', null, 'DTIYU fanidan dars beruvchi o''qituvchi (o''rinbosar).'),
('Xasanov Panji Abduraxmonovich', 'Huquqshunos', 'Huquqshunoslik', '20 yil', 'Oliy', 'Birinchi toifa', '+998 91 968-35-39', null, 'Huquqshunos sifatida texnikumda faoliyat yuritadi (o''rinbosar).');

SELECT 'leaders' as tbl, COUNT(*) FROM leaders
UNION ALL
SELECT 'teachers', COUNT(*) FROM teachers;

-- ═══════════════════════════════════════════════════
-- GURUHLAR VA O'QITUVCHI BIRIKTIRMALARI (SAMPLE DATA)
-- ═══════════════════════════════════════════════════

-- Sample Groups
INSERT INTO groups (name, specialty, course, academic_year, status) VALUES
('AT-101', 'Axborot texnologiyalari', 1, '2024-2025', 'ACTIVE'),
('IQ-201', 'Iqtisodiyot va buxgalteriya', 2, '2024-2025', 'ACTIVE'),
('AV-102', 'Avtomobilsozlik', 1, '2024-2025', 'ACTIVE')
ON CONFLICT (name) DO NOTHING;

-- Sample Teacher User
INSERT INTO users (full_name, email, password_hash, role, phone)
VALUES ('Dilbar Abdullayeva', 'o''qituvchi@texnikum.uz',
        '$2a$10$slYQmyNdgTY18LLjOB1E9.e0Qzg.4KL2mBJFrXzJ0BvE4YIOQ7Pm2', -- "teacher123"
        'TEACHER', '+998902667881')
ON CONFLICT (email) DO NOTHING;

-- Update Teacher record with user_id
UPDATE teachers 
SET user_id = (SELECT id FROM users WHERE email = 'o''qituvchi@texnikum.uz' LIMIT 1)
WHERE full_name LIKE 'Abdullayeva Dilbar%';


