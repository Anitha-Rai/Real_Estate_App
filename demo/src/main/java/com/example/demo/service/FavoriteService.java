package com.example.demo.service;

import com.example.demo.entity.Favorite;
import java.util.List;

public interface FavoriteService {

    // ================= ADD =================
    Favorite addFavorite(Long userId, Long propertyId);

    // ================= REMOVE =================
    void removeFavorite(Long userId, Long propertyId);

    // ================= GET =================
    List<Favorite> getUserFavorites(Long userId);

    // ================= COUNT =================
    long countFavorites(Long propertyId);
}