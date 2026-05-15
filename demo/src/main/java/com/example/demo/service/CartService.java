package com.example.demo.service;

import org.springframework.data.domain.Page;
import com.example.demo.entity.Cart;

public interface CartService {

    // ================= ADD =================
    Cart addToCart(Long userId, Long propertyId);

    // ================= REMOVE =================
    void removeFromCart(Long userId, Long propertyId);

    // ================= GET =================
    Page<Cart> getUserCart(Long userId, int page, int size);

    // ================= COUNT =================
    long countCartByProperty(Long propertyId);
}