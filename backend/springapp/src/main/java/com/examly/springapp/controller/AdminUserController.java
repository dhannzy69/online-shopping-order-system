package com.examly.springapp.controller;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepo;

@RestController
@RequestMapping("/api/admin/users")
@PreAuthorize("hasRole('ADMIN')")
public class AdminUserController {

    private final UserRepo userRepo;

    public AdminUserController(UserRepo userRepo) {
        this.userRepo = userRepo;
    }

    // ✅ GET ALL USERS
    @GetMapping
    public List<User> getAllUsers() {
        return userRepo.findAll();
    }

    // ✅ CHANGE USER ROLE
    @PutMapping("/{id}/role")
    public User updateUserRole(
            @PathVariable Long id,
            @RequestParam String role
    ) {
        User user = userRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setRole(role);
        return userRepo.save(user);
    }
}
