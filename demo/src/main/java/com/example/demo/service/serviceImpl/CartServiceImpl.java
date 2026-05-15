package com.example.demo.service.serviceImpl;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import com.example.demo.repository.PropertyRepository;
import com.example.demo.entity.Cart;
import com.example.demo.entity.Property;
import com.example.demo.entity.User;
import com.example.demo.repository.CartRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.CartService;

@Service
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepo;
    private final UserRepository userRepo;
    private final PropertyRepository propertyRepo;

    public CartServiceImpl(CartRepository cartRepo,
                           UserRepository userRepo,
                           PropertyRepository propertyRepo) {
        this.cartRepo = cartRepo;
        this.userRepo = userRepo;
        this.propertyRepo = propertyRepo;
    }

    // ================= ADD TO CART =================
    @Override
    public Cart addToCart(Long userId, Long propertyId) {

        // ✅ FIXED METHOD
        cartRepo.findByUser_IdAndProperty_Id(userId, propertyId)
                .ifPresent(c -> {
                    throw new RuntimeException("Property already in cart");
                });

        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Property property = propertyRepo.findById(propertyId)
                .orElseThrow(() -> new RuntimeException("Property not found"));

        Cart cart = new Cart();
        cart.setUser(user);
        cart.setProperty(property);

        return cartRepo.save(cart);
    }

    // ================= REMOVE FROM CART =================
    @Override
    public void removeFromCart(Long userId, Long propertyId) {

        Cart cart = cartRepo.findByUser_IdAndProperty_Id(userId, propertyId)
                .orElseThrow(() -> new RuntimeException("Cart item not found"));

        cartRepo.delete(cart);
    }

    // ================= GET USER CART =================
    @Override
    public Page<Cart> getUserCart(Long userId, int page, int size) {

        return cartRepo.findByUser_Id(userId, PageRequest.of(page, size));
    }

    // ================= COUNT =================
    @Override
    public long countCartByProperty(Long propertyId) {
        return cartRepo.countByProperty_Id(propertyId);
    }
}