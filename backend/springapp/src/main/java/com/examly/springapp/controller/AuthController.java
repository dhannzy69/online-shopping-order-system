package com.examly.springapp.controller;

import java.util.Map;
import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepo;
import com.examly.springapp.security.JwtUtil;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    private final UserRepo userRepo;
    private final PasswordEncoder passwordEncoder;

    public AuthController(UserRepo userRepo, PasswordEncoder passwordEncoder) {
        this.userRepo = userRepo;
        this.passwordEncoder = passwordEncoder;
    }

    // ===== REGISTER =====
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {

        if (userRepo.findByEmail(user.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body("Email already exists");
        }

        // 🔐 ENCODE PASSWORD
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        User saved = userRepo.save(user);
        saved.setPassword(null); // never send password back

        return ResponseEntity.ok(saved);
    }

    // ===== LOGIN =====
    @PostMapping("/login")
public ResponseEntity<?> login(@RequestBody User user) {

    User dbUser = userRepo.findByEmail(user.getEmail())
            .orElseThrow(() -> new RuntimeException("Invalid credentials"));

    if (!passwordEncoder.matches(user.getPassword(), dbUser.getPassword())) {
        return ResponseEntity.status(401).body("Invalid credentials");
    }

    // 🎟️ GENERATE JWT WITH ROLE
String token = JwtUtil.generateToken(
        dbUser.getEmail(),
        dbUser.getRole()
);

return ResponseEntity.ok(
    Map.of(
        "token", token,
        "userId", dbUser.getUserId(),
        "email", dbUser.getEmail(),
        "role", dbUser.getRole()
    )
);

}

}
