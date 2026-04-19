package com.example.Hostel.Component;

import com.example.Hostel.Entities.User;
import com.example.Hostel.Enums.Role;
import com.example.Hostel.Repo.UserRepo;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DatabaseSeeder implements CommandLineRunner {
    private final UserRepo userRepo;
    @Override
    public void run(String... args) throws Exception {
        if (userRepo.findByRole(Role.ADMIN).isEmpty()) {
            User admin = new User();
            admin.setName("Super Admin");
            admin.setUID(12502223L);
            admin.setUsername("admin");  // 🔥 MUST ADD
            admin.setEmail("admin@hostel.com");
            // Inside your DatabaseSeeder run() method:
            admin.setPassword(new BCryptPasswordEncoder().encode("admin123"));
            admin.setRole(Role.ADMIN);
            userRepo.save(admin);
            System.out.println("Default Admin initialized in database.");
        }
    }
}
