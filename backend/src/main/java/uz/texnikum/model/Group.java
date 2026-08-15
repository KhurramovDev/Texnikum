package uz.texnikum.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "groups")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Group {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;            // Masalan: "AT-101"

    private String specialty;       // Mutaxassislik (masalan: "Axborot texnologiyalari")

    @Builder.Default
    private Integer course = 1;     // Kurs (1, 2, 3, 4)

    private String academicYear;    // O'quv yili (masalan: "2024-2025")

    @Builder.Default
    private String status = "ACTIVE"; // ACTIVE, ARCHIVED

    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();
}
