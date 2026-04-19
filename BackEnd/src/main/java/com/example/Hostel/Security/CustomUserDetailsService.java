package com.example.Hostel.Security;

import com.example.Hostel.Entities.User;
import com.example.Hostel.Repo.UserRepo;
import lombok.Data;
import org.jspecify.annotations.Nullable;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsPasswordService;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
@Data
public class CustomUserDetailsService implements UserDetailsService, UserDetailsPasswordService {

    private final UserRepo userRepo;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = userRepo.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with username: " + username));

        // Prefix the role with "ROLE_" as Spring Security expects this convention
        SimpleGrantedAuthority authority = new SimpleGrantedAuthority("ROLE_" + user.getRole().name());

        return new org.springframework.security.core.userdetails.User(
                user.getUsername(),
                user.getPassword(),
                Collections.singletonList(authority)
        );
    }

    @Override
    public UserDetails updatePassword(UserDetails userDetails, @Nullable String newPassword) {
        // 1. Find the user in your database
        User user = userRepo.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        // 2. Update their password.
        // Note: Spring Security has ALREADY encoded 'newPassword' before passing it to this method!
        user.setPassword(newPassword);

        // 3. Save the updated user back to the database
        userRepo.save(user);

        // 4. Return a fresh UserDetails object with the new password
        return new org.springframework.security.core.userdetails.User(
                user.getEmail(),
                user.getPassword(),
                userDetails.getAuthorities()
        );
    }
}
