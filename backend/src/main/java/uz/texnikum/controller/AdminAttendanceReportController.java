package uz.texnikum.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;
import uz.texnikum.model.Attendance;
import uz.texnikum.repository.AttendanceRepository;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/admin/attendance")
@RequiredArgsConstructor
public class AdminAttendanceReportController {

    private final AttendanceRepository attendanceRepository;

    @GetMapping("/reports")
    public List<Attendance> getReports(
            @RequestParam(required = false) Long groupId,
            @RequestParam(required = false) Long subjectId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fromDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate toDate
    ) {
        LocalDate start = from != null ? from : fromDate;
        LocalDate end   = to != null ? to : toDate;
        return attendanceRepository.findReport(groupId, subjectId, start, end);
    }
}
