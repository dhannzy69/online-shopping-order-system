package com.examly.springapp.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.Order;
import com.examly.springapp.model.OrderItem;
import com.examly.springapp.model.Product;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.OrderRepo;
import com.examly.springapp.repository.ProductRepo;
import com.examly.springapp.repository.UserRepo;
import com.examly.springapp.service.OrderService;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderRepo orderRepo;
    private final UserRepo userRepo;
    private final ProductRepo productRepo;
    private final OrderService orderService;

    public OrderController(
        OrderRepo orderRepo,
        UserRepo userRepo,
        ProductRepo productRepo,
        OrderService orderService
) {
    this.orderRepo = orderRepo;
    this.userRepo = userRepo;
    this.productRepo = productRepo;
    this.orderService = orderService;
}

    // ===== CREATE ORDER =====
    @PreAuthorize("hasRole('USER')")
    @PostMapping
    public ResponseEntity<Order> createOrder(
            @RequestBody Order order,
            Authentication authentication
    ) {
        String email = authentication.getName();

        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        order.setUser(user);

        double total = 0;

        for (OrderItem item : order.getItems()) {

            Product product = productRepo.findById(item.getProductId())
                    .orElseThrow(() ->
                            new RuntimeException("Product not found")
                    );

            if (product.getStockQuantity() < item.getQuantity()) {
                throw new RuntimeException(
                        "Not enough stock for " + product.getProductName()
                );
            }

            product.setStockQuantity(
                    product.getStockQuantity() - item.getQuantity()
            );

            item.setProductName(product.getProductName());
            item.setPrice(product.getPrice());
            item.setOrder(order); // 🔥 VERY IMPORTANT

            total += product.getPrice() * item.getQuantity();
        }

        order.setTotalAmount(total);
        order.setStatus("PLACED");

        return ResponseEntity.ok(orderRepo.save(order));
    }

    @PreAuthorize("hasRole('USER')")
@PostMapping("/cod")
public ResponseEntity<Order> placeCODOrder(
        @RequestBody Order order,
        Authentication authentication
) {
    String email = authentication.getName();

    User user = userRepo.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    order.setUser(user);
    order.setPaymentMethod("COD");
    order.setPaymentStatus("PENDING");
    order.setStatus("PLACED");

    double total = 0;

    for (OrderItem item : order.getItems()) {

        Product product = productRepo.findById(item.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        product.setStockQuantity(
                product.getStockQuantity() - item.getQuantity()
        );

        item.setProductName(product.getProductName());
        item.setPrice(product.getPrice());
        item.setOrder(order);

        total += product.getPrice() * item.getQuantity();
    }

    order.setTotalAmount(total);

    return ResponseEntity.ok(orderRepo.save(order));
}

        @PreAuthorize("hasRole('USER')")
@PostMapping("/razorpay-success")
public ResponseEntity<Order> razorpaySuccess(
        @RequestBody Order order,
        Authentication authentication
) {
    String email = authentication.getName();

    User user = userRepo.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    order.setUser(user);
    order.setPaymentMethod("RAZORPAY");
    order.setPaymentStatus("PAID");
    order.setStatus("PLACED");

    return ResponseEntity.ok(orderRepo.save(order));
}




    // ===== USER ORDER HISTORY =====
    @PreAuthorize("hasRole('USER')")
@GetMapping("/my")
public ResponseEntity<List<Order>> getMyOrders(Authentication authentication) {

    String email = authentication.getName();

    User user = userRepo.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    return ResponseEntity.ok(
            orderService.getOrdersByUser(user.getUserId())
    );
}


    // ===== ADMIN: ALL ORDERS =====
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping
    public ResponseEntity<List<Order>> getAllOrders() {
        return ResponseEntity.ok(orderRepo.findAll());
    }


    
}
