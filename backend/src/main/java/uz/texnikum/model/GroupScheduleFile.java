package uz.texnikum.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "group_schedule_files")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GroupScheduleFile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String groupName;

    @Column(nullable = false)
    private String fileUrl;
}
