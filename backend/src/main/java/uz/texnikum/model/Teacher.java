package uz.texnikum.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "teachers")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Teacher {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String fullName;        // Ism-familiya

    private String position;        // Lavozim (masalan: "Matematika o'qituvchisi")

    private String subject;         // Fan nomi

    private String experience;      // Tajriba (masalan: "15 yil")

    private String education;       // Ma'lumot (masalan: "Oliy")

    private String category;        // Toifa (masalan: "Oliy toifa", "Birinchi toifa")

    private String phone;           // Telefon raqami

    private String email;           // Email manzil

    @Column(columnDefinition = "TEXT")
    private String bio;             // Qisqacha tarjimai hol

    private String photoUrl;        // Dumaloq rasm URL
}
