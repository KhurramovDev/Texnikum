package uz.texnikum.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "applications")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String fullName;

    @Column(nullable = false)
    private String phone;

    private String additionalPhone;

    private String email;

    @Column(nullable = false)
    private String program;

    private String region;

    private String district;

    private String school;

    private String gender;

    private String attestatUrl;

    private String fatherPassportUrl;

    private String motherPassportUrl;

    private String studentIdUrl;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private Status status = Status.PENDING;

    @Column(updatable = false)
    private LocalDateTime submittedAt;

    @PrePersist
    public void prePersist() {
        this.submittedAt = LocalDateTime.now();
    }

    public enum Status {
        PENDING, REVIEWED, ACCEPTED, REJECTED
    }
}
