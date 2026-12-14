package com.sideb.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.sideb.backend.model.Order;

public interface OrderRepository extends JpaRepository<Order, Long> {
    
}