package com.example.Hostel.Repo;

import com.example.Hostel.Entities.Leave;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LeaveRepo extends JpaRepository<Leave, Long> {
    List<Leave> findByStudent_Room_Warden_Id(Long wardenId);
}
