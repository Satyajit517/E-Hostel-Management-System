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

import java.util.List;

@Service
@AllArgsConstructor
public class WardenService {
    private final UserRepo userRepo;
    private final LeaveRepo leaveRepo;
    private final ComplaintRepo complaintRepo;

    public List<User> getMyStudents(Long wardenId) {
        return userRepo.findByRoom_Warden_Id(wardenId);
    }

    public Leave updateLeaveStatus(Long leaveId, RequestStatus status) {
        Leave leave = leaveRepo.findById(leaveId).orElseThrow();
        leave.setStatus(status);
        return leaveRepo.save(leave);
    }

    public Complaint updateComplaintStatus(Long complaintId, RequestStatus status) {
        Complaint complaint = complaintRepo.findById(complaintId).orElseThrow();
        complaint.setStatus(status);
        return complaintRepo.save(complaint);
    }
}
