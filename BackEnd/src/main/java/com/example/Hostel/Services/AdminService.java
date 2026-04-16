package com.example.Hostel.Services;

import com.example.Hostel.Entities.Room;
import com.example.Hostel.Entities.User;
import com.example.Hostel.Enums.Role;
import com.example.Hostel.Repo.RoomRepo;
import com.example.Hostel.Repo.UserRepo;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@RequiredArgsConstructor
@Service
public class AdminService {
    private final UserRepo userRepo;
    private final RoomRepo roomRepo;
    private com.example.Hostel.Enums.Role Role;

    public User createUser(User user) {
        return userRepo.save(user); // Can be Warden or Student
    }

    public void deleteUser(Long id) {
        userRepo.deleteById(id);
    }

    public Room createRoom(Room room) {
        return roomRepo.save(room);
    }

    public User allocateStudentToRoom(Long studentId, Long roomId) {
        User student = userRepo.findById(studentId).orElseThrow();
        Room room = roomRepo.findById(roomId).orElseThrow();

        if (student.getRole() == Role.STUDENT) {
            student.setRoom(room);
            return userRepo.save(student);
        }
        throw new RuntimeException("User is not a student");
    }
}
