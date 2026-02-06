package com.examly.springapp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.Product;
import com.examly.springapp.model.PurchaseOrder;
import com.examly.springapp.model.PurchaseOrderItem;
import com.examly.springapp.repository.ProductRepo;
import com.examly.springapp.repository.PurchaseOrderItemRepo;
import com.examly.springapp.repository.PurchaseOrderRepo;

@Service
public class PurchaseOrderItemServiceImpl implements PurchaseOrderItemService {

    private final PurchaseOrderItemRepo repo;

    @Autowired
    private ProductRepo productRepo;           // Inject ProductRepo

    @Autowired
    private PurchaseOrderRepo orderRepo;       // Inject PurchaseOrderRepo

    public PurchaseOrderItemServiceImpl(PurchaseOrderItemRepo repo) {
        this.repo = repo;
    }

    @Override
    public PurchaseOrderItem addPurchaseOrderItem(PurchaseOrderItem item) {
        // Check if product exists
        Product product = productRepo.findById(item.getProduct().getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        // Check if purchase order exists
        PurchaseOrder order = orderRepo.findById(item.getPurchaseOrder().getPurchaseOrderId())
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));

        item.setProduct(product);           // Link existing product
        item.setPurchaseOrder(order);       // Link existing order

        return repo.save(item);             // Save the item
    }

    @Override
    public List<PurchaseOrderItem> getItemsByOrderId(Long orderId) {
        return repo.findByPurchaseOrder_PurchaseOrderId(orderId);
    }

    @Override
    public PurchaseOrderItem updatePurchaseOrderItem(Long id, PurchaseOrderItem item) {
        PurchaseOrderItem existing = repo.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "PurchaseOrderItem not found with id " + id));

        existing.setQuantity(item.getQuantity());
        existing.setUnitPrice(item.getUnitPrice());
        existing.setProduct(item.getProduct());
        existing.setPurchaseOrder(item.getPurchaseOrder());

        return repo.save(existing);
    }

    @Override
    public void deletePurchaseOrderItem(Long id) {
        PurchaseOrderItem existing = repo.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "PurchaseOrderItem not found with id " + id));

        repo.delete(existing);
    }
}
