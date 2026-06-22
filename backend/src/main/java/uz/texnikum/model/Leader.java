package uz.texnikum.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "leaders")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Leader {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String fullName;       // Ism-familiya

    private String role;           // Lavozimi (Direktor, O'rinbosar, ...)

    private String phone;          // Telefon raqami

    private String email;          // Email

    private String subject;        // Dars bersa, qaysi fan

    @Column(columnDefinition = "TEXT")
    private String bio;            // Qisqacha ma'lumot

    private String photoUrl;       // Rasm URL

    private Integer sortOrder;     // Tartib raqami (Direktor = 0)
}
