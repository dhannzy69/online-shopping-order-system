package com.examly.springapp.controller;

import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin
public class PaymentController {

    @Value("${razorpay.key.id}")
    private String keyId;

    @Value("${razorpay.key.secret}")
    private String keySecret;

    @PostMapping("/create-order")
@PreAuthorize("hasRole('USER')")
public Map<String, Object> createOrder(@RequestBody Map<String, Object> data) throws Exception {

    int amount = (int) Math.round(Double.parseDouble(data.get("amount").toString()) * 100);

    RazorpayClient razorpay = new RazorpayClient(keyId, keySecret);

    JSONObject options = new JSONObject();
    options.put("amount", amount);
    options.put("currency", "INR");
    options.put("receipt", "txn_" + System.currentTimeMillis());

    Order order = razorpay.orders.create(options);

    Map<String, Object> response = new HashMap<>();
    response.put("orderId", order.get("id"));
    response.put("amount", order.get("amount"));
    response.put("currency", order.get("currency"));
    response.put("key", keyId);

    return response;
}
}