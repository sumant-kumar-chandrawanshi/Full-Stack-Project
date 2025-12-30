package com.sumant.elearning_backend.controller;

import com.sumant.elearning_backend.dto.*;
import com.sumant.elearning_backend.model.User;

import com.sumant.elearning_backend.repository.UserRepository;

import com.sumant.elearning_backend.security.JwtService;
import lombok.RequiredArgsConstructor;

import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import org.springframework.http.*;
// import com.sumant.elearning_backend.repository.PasswordResetTokenRepository;
// import com.sumant.elearning_backend.model.PasswordResetToken;
// import java.util.Map;

// import java.time.LocalDateTime;
import java.util.Set;
// import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000") // adjust port
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {

        if (userRepository.existsByUsername(request.getUsername())) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body("Username already taken");
        }

        if (userRepository.existsByEmail(request.getEmail())) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body("Email already in use");
        }

        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .fullName(request.getFullName())
                .password(passwordEncoder.encode(request.getPassword()))
                .roles(Set.of("ROLE_USER"))
                .build();

        userRepository.save(user);

        String token = jwtService.generateToken(user.getUsername());

        return ResponseEntity.ok(new AuthResponse(token));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {

        Authentication auth = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(), request.getPassword()
                )
        );

        String token = jwtService.generateToken(request.getUsername());

        return ResponseEntity.ok(new AuthResponse(token));
    }

//     @PostMapping("/auth/forgot-password")
// public ResponseEntity<?> forgotPassword(@RequestBody Map<String, String> request) {
//     String email = request.get("email");

//     User user = userRepository.findByEmail(email)
//             .orElseThrow(() -> new RuntimeException("User not found"));

//     String token = UUID.randomUUID().toString();

//     PasswordResetToken resetToken = PasswordResetToken.builder()
//             .token(token)
//             .user(user)
//             .expiryDate(LocalDateTime.now().plusHours(1))
//             .build();

//     tokenRepository.save(resetToken);

//     emailService.sendEmail(user.getEmail(),
//             "Password Reset Request",
//             "Click here to reset your password: http://localhost:3000/reset-password?token=" + token);

//     return ResponseEntity.ok("Password reset email sent");
// }

// @PostMapping("/auth/reset-password")
// public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> request) {
//     String token = request.get("token");
//     String newPassword = request.get("password");

//     PasswordResetToken resetToken = tokenRepository.findByToken(token)
//             .orElseThrow(() -> new RuntimeException("Invalid token"));

//     if (resetToken.getExpiryDate().isBefore(LocalDateTime.now())) {
//         return ResponseEntity.badRequest().body("Token expired");
//     }

//     User user = resetToken.getUser();
//     user.setPassword(passwordEncoder.encode(newPassword));
//     userRepository.save(user);

//     tokenRepository.delete(resetToken);

//     return ResponseEntity.ok("Password updated successfully");
// }


}
