package com.sideb.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.sideb.backend.model.Product;
import com.sideb.backend.repository.ProductRepository;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> findAll() {
        return productRepository.findAll();
    }
}