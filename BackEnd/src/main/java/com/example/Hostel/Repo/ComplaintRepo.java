package com.example.Hostel.Repo;

import com.example.Hostel.Entities.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ComplaintRepo extends JpaRepository<Complaint, Long> {
    List<Complaint> findByStudent_Room_Warden_Id(Long wardenId);
}
