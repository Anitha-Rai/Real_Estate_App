package com.example.demo.controller;

import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.Cart;
import com.example.demo.service.CartService;

@RestController
@RequestMapping("/cart")
@CrossOrigin(origins = "http://localhost:5173") 
public class CartController {

    private final CartService service;

    public CartController(CartService service) {
        this.service = service;
    }

    //  ADD TO CART
    @PostMapping("/add")
    public ResponseEntity<Cart> addToCart(
            @RequestParam Long userId,
            @RequestParam Long propertyId) {

        if (userId == null || propertyId == null) {
            throw new RuntimeException("UserId and PropertyId are required");
        }

        return ResponseEntity.ok(service.addToCart(userId, propertyId));
    }

    //  REMOVE FROM CART
    @DeleteMapping("/remove")
    public ResponseEntity<String> removeFromCart(
            @RequestParam Long userId,
            @RequestParam Long propertyId) {

        service.removeFromCart(userId, propertyId);
        return ResponseEntity.ok("Removed from cart");
    }

    //  GET USER CART
    @GetMapping("/user/{userId}")
    public ResponseEntity<Page<Cart>> getUserCart(
            @PathVariable Long userId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {

        return ResponseEntity.ok(service.getUserCart(userId, page, size));
    }

    //  COUNT
    @GetMapping("/property/{propertyId}/count")
    public ResponseEntity<Long> countCart(@PathVariable Long propertyId) {
        return ResponseEntity.ok(service.countCartByProperty(propertyId));
    }
}