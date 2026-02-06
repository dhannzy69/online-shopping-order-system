package com.examly.springapp.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.PurchaseOrder;
import com.examly.springapp.repository.PurchaseOrderRepo;

@Service
public class PurchaseOrderServiceImpl implements PurchaseOrderService {

    private final PurchaseOrderRepo repo;

    public PurchaseOrderServiceImpl(PurchaseOrderRepo repo) {
        this.repo = repo;
    }

    @Override
    public PurchaseOrder addPurchaseOrder(PurchaseOrder order) {
        return repo.save(order);
    }

    @Override
    public List<PurchaseOrder> getAllPurchaseOrders() {
        return repo.findAll();
    }

    @Override
    public PurchaseOrder getPurchaseOrderById(Long id) {
        return repo.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Purchase order not found with id " + id));
    }

    @Override
    public PurchaseOrder updatePurchaseOrder(Long id, PurchaseOrder order) {
        PurchaseOrder existing = getPurchaseOrderById(id);

        existing.setOrderNumber(order.getOrderNumber());
        existing.setOrderDate(order.getOrderDate());
        existing.setStatus(order.getStatus());
        existing.setSupplier(order.getSupplier());

        return repo.save(existing);
    }

    @Override
    public void deletePurchaseOrder(Long id) {
        PurchaseOrder existing = getPurchaseOrderById(id);
        repo.delete(existing);
    }
}
