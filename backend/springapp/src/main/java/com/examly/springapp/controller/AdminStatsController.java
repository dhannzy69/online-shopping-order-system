package com.examly.springapp.controller;

import java.util.Map;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.repository.OrderRepo;
import com.examly.springapp.repository.ProductRepo;
import com.examly.springapp.repository.UserRepo;

@RestController
@RequestMapping("/api/admin/stats")
@PreAuthorize("hasRole('ADMIN')")
public class AdminStatsController {

    private final UserRepo userRepo;
    private final ProductRepo productRepo;
    private final OrderRepo orderRepo;

    public AdminStatsController(
            UserRepo userRepo,
            ProductRepo productRepo,
            OrderRepo orderRepo
    ) {
        this.userRepo = userRepo;
        this.productRepo = productRepo;
        this.orderRepo = orderRepo;
    }

    @GetMapping
    public Map<String, Long> getStats() {
        return Map.of(
            "users", userRepo.count(),
            "products", productRepo.count(),
            "orders", orderRepo.count()
        );
    }
}
