package com.example.Hostel.Entities;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Room {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String blockName;
    private String roomNumber;

    @ManyToOne
    @JoinColumn(name = "warden_id")
    private User warden;
}
