package uz.texnikum.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "teacher_assignments", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"teacher_id", "subject_id", "group_id", "academic_year", "semester"})
})
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TeacherAssignment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "teacher_id", nullable = false)
    private Teacher teacher;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "subject_id", nullable = false)
    private Subject subject;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "group_id", nullable = false)
    private Group group;

    @Column(name = "academic_year", nullable = false)
    private String academicYear;

    @Column(nullable = false)
    @Builder.Default
    private Integer semester = 1;

    @Column(name = "hours_per_week")
    @Builder.Default
    private Integer hoursPerWeek = 2;
}
