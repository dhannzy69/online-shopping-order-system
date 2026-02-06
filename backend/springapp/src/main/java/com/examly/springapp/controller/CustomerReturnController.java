package com.examly.springapp.controller;

import java.util.List;


import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.CustomerReturn;
import com.examly.springapp.service.CustomerReturnService;

@RestController
@RequestMapping("/api/customer-returns")
public class CustomerReturnController {

    private final CustomerReturnService service;

    // Constructor injection
    public CustomerReturnController(CustomerReturnService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<CustomerReturn> add(@RequestBody CustomerReturn c) {
        return new ResponseEntity<>(service.addCustomerReturn(c), HttpStatus.CREATED);
    }

    @GetMapping
    public List<CustomerReturn> getAll() {
        return service.getAllCustomerReturns();
    }

    @GetMapping("/{id}")
    public CustomerReturn getById(@PathVariable Long id) {
        return service.getCustomerReturnById(id);
    }
}

