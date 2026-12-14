package com.sideb.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.sideb.backend.model.OrderItem;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

}