package com.example.Hostel.Controllers;

import com.example.Hostel.Entities.Room;
import com.example.Hostel.Entities.User;
import com.example.Hostel.Services.AdminService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
public class AdminController {
    private final AdminService adminService;

    public AdminController(AdminService adminService) { this.adminService = adminService; }

    @PostMapping("/users")
    public User createUser(@RequestBody User user) {
        return adminService.createUser(user);
    }
    @DeleteMapping("/users/{id}")
    public void deleteUser(@PathVariable Long id) {
        adminService.deleteUser(id);
    }

    @PostMapping("/rooms")
    public Room createRoom(@RequestBody Room room) {
        return adminService.createRoom(room);
    }

    @PutMapping("/allocate")
    public User allocateStudent(@RequestParam Long studentId, @RequestParam Long roomId) {
        return adminService.allocateStudentToRoom(studentId, roomId);
    }
}
