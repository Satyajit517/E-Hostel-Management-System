package com.example.Hostel.Controllers;

import com.example.Hostel.Entities.Complaint;
import com.example.Hostel.Entities.Leave;
import com.example.Hostel.Entities.User;
import com.example.Hostel.Enums.RequestStatus;
import com.example.Hostel.Services.WardenService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/warden")
@AllArgsConstructor
public class WardenController {
    private final WardenService wardenService;

    @GetMapping("/students/{wardenId}")
    public List<User> getStudents(@PathVariable Long wardenId) {
        // In a real app, wardenId comes from the authenticated JWT token, not the URL!
        return wardenService.getMyStudents(wardenId);
    }

    @PutMapping("/leave/{leaveId}")
    public Leave updateLeave(@PathVariable Long leaveId, @RequestParam RequestStatus status) {
        return wardenService.updateLeaveStatus(leaveId, status);
    }

    @PutMapping("/complaint/{complaintId}")
    public Complaint updateComplaint(@PathVariable Long complaintId, @RequestParam RequestStatus status) {
        return wardenService.updateComplaintStatus(complaintId, status);
    }
}
