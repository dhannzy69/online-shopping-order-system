package com.examly.springapp.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.examly.springapp.model.PurchaseOrderItem;
import com.examly.springapp.service.PurchaseOrderItemService;

@RestController
@RequestMapping("/api/purchase-order-items")
public class PurchaseOrderItemController {

    private final PurchaseOrderItemService service;

    public PurchaseOrderItemController(PurchaseOrderItemService service) {
        this.service = service;
    }

    @PostMapping
public ResponseEntity<PurchaseOrderItem> add(@RequestBody PurchaseOrderItem item) {
    return new ResponseEntity<>(service.addPurchaseOrderItem(item), HttpStatus.CREATED);
}

@GetMapping("/order/{orderId}")
public ResponseEntity<List<PurchaseOrderItem>> getByOrderId(@PathVariable Long orderId) {
    List<PurchaseOrderItem> list = service.getItemsByOrderId(orderId);

    if (list.isEmpty())
        return ResponseEntity.noContent().build();

    return ResponseEntity.ok(list);
}


    @PutMapping("/{id}")
    public PurchaseOrderItem update(@PathVariable Long id, @RequestBody PurchaseOrderItem poi) {
        return service.updatePurchaseOrderItem(id, poi);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deletePurchaseOrderItem(id);
    }
}
