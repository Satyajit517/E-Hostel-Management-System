package com.example.Hostel.Entities;

import com.example.Hostel.Enums.Role;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "student_uid",unique = true ,nullable = false)
    private Long UID;
    private String name;
    @Column(unique = true)
    private String email;
    private String password;

    private String username;

    @Enumerated(EnumType.STRING)
    private Role role;

    @ManyToOne
    @JoinColumn(name = "room_id")
    private Room room;

    private String phoneNumber;
    private String bloodGroup;

    @Embedded
    private Address address;

    @OneToOne(mappedBy = "user", cascade = CascadeType.ALL)
    private StudentProfile studentProfile;

}
