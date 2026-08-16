// ========================================================================
// MISOL: Mavjud AttendanceService ichida TelegramService qanday chaqiriladi
// (bu alohida fayl emas - mavjud kodga integratsiya namunasi)
// ========================================================================

@Service
@RequiredArgsConstructor
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final TelegramService telegramService;   // <-- shu qo'shiladi

    public void markAttendance(Lesson lesson, List<AttendanceRecord> records, Long teacherId) {

        for (AttendanceRecord record : records) {

            Attendance attendance = new Attendance();
            attendance.setLessonId(lesson.getId());
            attendance.setStudentId(record.getStudentId());
            attendance.setStatus(record.getStatus());
            attendance.setMarkedBy(teacherId);
            attendanceRepository.save(attendance);

            // Agar talaba "YO'Q" deb belgilansa - Telegram orqali xabar
            if (record.getStatus() == AttendanceStatus.ABSENT) {
                Student student = studentRepository.findById(record.getStudentId()).orElseThrow();

                String text = String.format(
                    "Diqqat! Siz %s kuni soat %s dagi %s fanidan darsda yo'q deb belgilandingiz.",
                    lesson.getDate(), lesson.getStartTime(), lesson.getSubjectName()
                );

                telegramService.notifyUser(
                    student.getUserId(),
                    Notification.NotificationType.ATTENDANCE_ABSENT,
                    text
                );
            }
        }
    }
}

// ========================================================================
// MISOL: AdmissionController - ariza holati o'zgarganda
// ========================================================================

@PutMapping("/api/admin/applications/{id}/status")
public void updateStatus(@PathVariable Long id, @RequestBody StatusUpdateRequest req) {
    Application app = applicationRepository.findById(id).orElseThrow();
    app.setStatus(req.getStatus());
    applicationRepository.save(app);

    String text = switch (req.getStatus()) {
        case REVIEWED -> "Arizangiz ko'rib chiqilmoqda.";
        case ACCEPTED -> "Tabriklaymiz! Arizangiz qabul qilindi.";
        case REJECTED -> "Afsuski, arizangiz rad etildi.";
        default -> "Ariza holati yangilandi: " + req.getStatus();
    };

    telegramService.notifyApplication(
        app.getId(),
        Notification.NotificationType.APPLICATION_STATUS,
        text
    );
}
