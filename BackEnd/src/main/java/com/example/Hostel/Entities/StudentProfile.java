package com.example.Hostel.Entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;


@Entity
@Getter
@Setter
public class StudentProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String courseName;
    private Integer enrollmentYear;
    private String fatherName;
    private String motherName;
    private String parentPhoneNumber;

    @OneToOne
    @JoinColumn(name = "user_id", referencedColumnName = "student_uid")
    @JsonIgnore
    private User user;
}
