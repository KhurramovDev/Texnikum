package uz.texnikum.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "inquiries")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Inquiry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String fullName;

    private String email;

    private String phone;

    private String subject;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String message;

    @Builder.Default
    private String status = "YANGI"; // YANGI, JARAYONDA, BAJARILDI

    @Column(columnDefinition = "TEXT")
    private String adminNote;

    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();
}
