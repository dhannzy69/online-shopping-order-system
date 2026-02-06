package com.examly.springapp.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.Supplier;
import com.examly.springapp.repository.SupplierRepo;

@Service
public class SupplierServiceImpl implements SupplierService {

    private final SupplierRepo repo;

    public SupplierServiceImpl(SupplierRepo repo) {
        this.repo = repo;
    }

    @Override
    public Supplier addSupplier(Supplier s) {
        return repo.save(s);
    }

    @Override
    public List<Supplier> getAllSuppliers() {
        return repo.findAll();
    }

    @Override
    public Supplier getSupplierById(Long id) {
        return repo.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Supplier not found with id " + id));
    }

    @Override
    public Supplier updateSupplier(Long id, Supplier s) {
        Supplier existing = getSupplierById(id);

        existing.setSupplierName(s.getSupplierName());
        existing.setContactNumber(s.getContactNumber());
        existing.setEmail(s.getEmail());
        existing.setAddress(s.getAddress());

        return repo.save(existing);
    }

    @Override
    public void deleteSupplier(Long id) {
        Supplier existing = getSupplierById(id);
        repo.delete(existing);
    }
}
