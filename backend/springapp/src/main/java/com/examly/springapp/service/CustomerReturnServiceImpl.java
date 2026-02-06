package com.examly.springapp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.CustomerReturn;
import com.examly.springapp.model.Product;
import com.examly.springapp.repository.CustomerReturnRepo;
import com.examly.springapp.repository.ProductRepo;

@Service
public class CustomerReturnServiceImpl implements CustomerReturnService {

    @Autowired
    private CustomerReturnRepo repo;

    @Autowired
    private ProductRepo productRepo;  // Inject ProductRepo

    @Override
    public CustomerReturn addCustomerReturn(CustomerReturn cr) {
        // Check if product exists
        Product product = productRepo.findById(cr.getProduct().getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        cr.setProduct(product); // Link the existing product
        return repo.save(cr);   // Save the customer return
    }

    @Override
    public List<CustomerReturn> getAllCustomerReturns() {
        return repo.findAll();
    }

    @Override
    public CustomerReturn getCustomerReturnById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer return not found"));
    }
}
