package com.example.demo.controller;

import com.example.demo.entity.Favorite;
import com.example.demo.service.FavoriteService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/favorites")
@CrossOrigin(origins = "http://localhost:5173") 
public class FavoriteController {

    private final FavoriteService service;

    public FavoriteController(FavoriteService service) {
        this.service = service;
    }

    // ADD FAVORITE
    @PostMapping("/add")
    public ResponseEntity<Favorite> addFavorite(
            @RequestParam Long userId,
            @RequestParam Long propertyId) {

        if (userId == null || propertyId == null) {
            throw new RuntimeException("UserId and PropertyId are required");
        }

        return ResponseEntity.ok(service.addFavorite(userId, propertyId));
    }

    //  REMOVE FAVORITE
    @DeleteMapping("/remove")
    public ResponseEntity<String> removeFavorite(
            @RequestParam Long userId,
            @RequestParam Long propertyId) {

        service.removeFavorite(userId, propertyId);
        return ResponseEntity.ok("Removed from favorites");
    }

    //  GET USER FAVORITES
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Favorite>> getFavorites(@PathVariable Long userId) {
        return ResponseEntity.ok(service.getUserFavorites(userId));
    }

    // COUNT FAVORITES
    @GetMapping("/property/{propertyId}/count")
    public ResponseEntity<Long> countFavorites(@PathVariable Long propertyId) {
        return ResponseEntity.ok(service.countFavorites(propertyId));
    }
}