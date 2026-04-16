package com.example.Hostel.Entities;

import com.example.Hostel.Enums.RequestStatus;
import jakarta.persistence.*;
import lombok.*;


@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Complaint {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String description;

    @Enumerated(EnumType.STRING)
    private RequestStatus status = RequestStatus.PENDING; // PENDING or RESOLVED

    @ManyToOne
    @JoinColumn(name = "student_id")
    private User student;
}
