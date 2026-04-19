package com.example.Hostel.Controllers;

import com.example.Hostel.Component.JwtService;
import com.example.Hostel.Entities.User;
import com.example.Hostel.Repo.UserRepo;
import com.example.Hostel.Security.CustomUserDetailsService;
import lombok.Data;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final CustomUserDetailsService userDetailsService;
    private final JwtService jwtService;
    private final UserRepo userRepo; // Inject UserRepo directly to avoid casting issues

    public AuthController(AuthenticationManager authenticationManager,
                          CustomUserDetailsService userDetailsService,
                          JwtService jwtService,
                          UserRepo userRepo) {
        this.authenticationManager = authenticationManager;
        this.userDetailsService = userDetailsService;
        this.jwtService = jwtService;
        this.userRepo = userRepo;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getUsername(),   // ✅ FIX
                            request.getPassword()
                    )
            );

            User user = userRepo.findByUsername(request.getUsername())
                    .orElseThrow(() -> new RuntimeException("User not found"));

            UserDetails userDetails = userDetailsService.loadUserByUsername(request.getUsername());
            String jwt = jwtService.generateToken(userDetails);

            return ResponseEntity.ok(
                    new AuthResponse(jwt, user.getId(), user.getRole().name(), user.getName())
            );

        } catch (BadCredentialsException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new ErrorResponse("Invalid username or password."));
        }
    }
}

@Data
class AuthRequest {
    private String username;
    private String password;
}

@Data
class AuthResponse {
    private String token;
    private Long id;
    private String role;
    private String name;

    public AuthResponse(String token, Long id, String role, String name) {
        this.token = token;
        this.id = id;
        this.role = role;
        this.name = name;
    }
}

@Data
class ErrorResponse {
    private String message;
    public ErrorResponse(String message) { this.message = message; }
}