package uz.texnikum.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "lessons")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Lesson {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "teacher_assignment_id", nullable = false)
    private TeacherAssignment teacherAssignment;

    @Column(name = "day_of_week", nullable = false)
    private String dayOfWeek;       // MONDAY, TUESDAY, etc. or Dushanba...

    @Column(name = "start_time", nullable = false)
    private String startTime;       // "08:30"

    @Column(name = "end_time", nullable = false)
    private String endTime;         // "09:50"

    private String room;            // "302-xona"

    @Builder.Default
    private String status = "ACTIVE"; // ACTIVE, CANCELLED
}
