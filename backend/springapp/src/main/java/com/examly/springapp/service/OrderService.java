package com.examly.springapp.service;

import java.util.List;
import com.examly.springapp.model.Order;

public interface OrderService {

    List<Order> getOrdersByUser(Long userId);

    List<Order> getAllOrders();
}
