package com.example.Hostel.Services;

import com.example.Hostel.Entities.Complaint;
import com.example.Hostel.Entities.Leave;
import com.example.Hostel.Entities.User;
import com.example.Hostel.Enums.RequestStatus;
import com.example.Hostel.Repo.ComplaintRepo;
import com.example.Hostel.Repo.LeaveRepo;
import com.example.Hostel.Repo.UserRepo;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class StudentService {
    private final LeaveRepo leaveRepo;
    private final ComplaintRepo complaintRepo;
    private final UserRepo userRepo;

    public User getMyProfile(Long studentId) {
        return userRepo.findById(studentId).orElseThrow();
    }

    public Leave applyForLeave(Long studentId, Leave leave) {
        User student = userRepo.findById(studentId).orElseThrow();
        leave.setStudent(student);
        leave.setStatus(RequestStatus.PENDING);
        return leaveRepo.save(leave);
    }

    public Complaint registerComplaint(Long studentId, Complaint complaint) {
        User student = userRepo.findById(studentId).orElseThrow();
        complaint.setStudent(student);
        complaint.setStatus(RequestStatus.PENDING);
        return complaintRepo.save(complaint);
    }
}
