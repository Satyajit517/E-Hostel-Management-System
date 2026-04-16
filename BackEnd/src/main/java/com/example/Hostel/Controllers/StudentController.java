package com.example.Hostel.Controllers;

import com.example.Hostel.Entities.Complaint;
import com.example.Hostel.Entities.Leave;
import com.example.Hostel.Entities.User;
import com.example.Hostel.Services.StudentService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

@AllArgsConstructor
@RestController
@RequestMapping("/api/student")
public class StudentController {
    private final StudentService studentService;

    @GetMapping("/profile/{studentId}")
    public User getProfile(@PathVariable Long studentId) {
        return studentService.getMyProfile(studentId);
    }

    @PostMapping("/leave/{studentId}")
    public Leave applyLeave(@PathVariable Long studentId, @RequestBody Leave leave) {
        return studentService.applyForLeave(studentId, leave);
    }

    @PostMapping("/complaint/{studentId}")
    public Complaint registerComplaint(@PathVariable Long studentId, @RequestBody Complaint complaint) {
        return studentService.registerComplaint(studentId, complaint);
    }
}
