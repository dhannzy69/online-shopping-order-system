package com.examly.springapp.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import com.examly.springapp.model.Product;

public interface ProductService {

    Page<Product> getAllProducts(Pageable pageable);

    Product getProductById(Long id);

    Product addProduct(Product product);

    void deleteProduct(Long id);
}
