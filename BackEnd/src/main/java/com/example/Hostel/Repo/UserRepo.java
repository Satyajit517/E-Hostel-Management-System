package com.example.Hostel.Repo;

import com.example.Hostel.Entities.User;
import com.example.Hostel.Enums.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface UserRepo extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    List<User> findByRole(Role role);
    List<User> findByRoom_Warden_Id(Long wardenId);
    Optional<User> findByUsername(String username);
}
