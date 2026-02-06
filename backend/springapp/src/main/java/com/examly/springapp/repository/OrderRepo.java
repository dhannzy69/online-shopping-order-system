package com.examly.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.examly.springapp.model.Order;

import java.util.List;

public interface OrderRepo extends JpaRepository<Order, Long> {

    // ✅ Correct query based on your entity structure
    List<Order> findByUser_UserIdOrderByOrderDateDesc(Long userId);
}
