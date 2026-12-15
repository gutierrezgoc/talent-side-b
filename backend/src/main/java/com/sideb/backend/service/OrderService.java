package com.sideb.backend.service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.sideb.backend.dto.OrderRequest;
import com.sideb.backend.model.Order;
import com.sideb.backend.model.OrderItem;
import com.sideb.backend.model.Product;
import com.sideb.backend.repository.OrderItemRepository;
import com.sideb.backend.repository.OrderRepository;
import com.sideb.backend.repository.ProductRepository;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final ProductRepository productRepository;

    @Value("${app.shipping-cost}")
    private BigDecimal shippingCost;

    @Value("${app.free-shipping-threshold}")
    private BigDecimal freeShippingThreshold;

    public OrderService(
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository,
            ProductRepository productRepository) {

        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.productRepository = productRepository;
    }

    @Transactional
    public Order createOrder(OrderRequest request) {

        BigDecimal subtotal = BigDecimal.ZERO;
        List<OrderItem> orderItems = new ArrayList<>();

        // Agrupar cantidades y ordenar los productos por ID
        Map<Long, Long> quantities = new TreeMap<>();

        for (OrderRequest.Item item : request.items()) {
            quantities.merge(
                    item.productId(),
                    item.quantity().longValue(),
                    Long::sum);
        }

        // Validar productos y calcular el subtotal
        for (Map.Entry<Long, Long> entry : quantities.entrySet()) {

            Long productId = entry.getKey();
            Long requestedQuantity = entry.getValue();

            Product product = productRepository.findByIdForUpdate(productId)
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND,
                            "Producto no encontrado: " + productId));

            if (product.getStock() < requestedQuantity) {
                throw new ResponseStatusException(
                        HttpStatus.CONFLICT,
                        "Stock insuficiente para " + product.getTitle());
            }

            int quantity = requestedQuantity.intValue();

            OrderItem orderItem = new OrderItem();
            orderItem.setProduct(product);
            orderItem.setQuantity(quantity);
            orderItem.setUnitPrice(product.getPrice());

            subtotal = subtotal.add(orderItem.getTotalPrice());

            orderItems.add(orderItem);
        }

        // Calcular gastos de envío
        BigDecimal shipping =
                subtotal.compareTo(freeShippingThreshold) >= 0
                        ? BigDecimal.ZERO
                        : shippingCost;

        // Crear pedido
        Order order = new Order();
        order.setDate(LocalDateTime.now());
        order.setSubtotal(subtotal);
        order.setShippingCost(shipping);
        order.setTotal(subtotal.add(shipping));

        order = orderRepository.save(order);

        // Guardar líneas y actualizar stock
        for (OrderItem orderItem : orderItems) {

            orderItem.setOrder(order);
            orderItemRepository.save(orderItem);

            Product product = orderItem.getProduct();

            product.setStock(
                    product.getStock() - orderItem.getQuantity());

            productRepository.save(product);
        }

        return order;
    }
}