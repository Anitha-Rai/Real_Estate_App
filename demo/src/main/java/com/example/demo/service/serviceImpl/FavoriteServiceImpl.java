package com.example.demo.service.serviceImpl;

import com.example.demo.entity.Favorite;
import com.example.demo.entity.Property;
import com.example.demo.entity.User;
import com.example.demo.repository.FavoriteRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.repository.PropertyRepository;
import com.example.demo.service.FavoriteService;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FavoriteServiceImpl implements FavoriteService {

    private final FavoriteRepository favoriteRepo;
    private final UserRepository userRepo;
    private final PropertyRepository propertyRepo;

    public FavoriteServiceImpl(FavoriteRepository favoriteRepo,
                               UserRepository userRepo,
                               PropertyRepository propertyRepo) {
        this.favoriteRepo = favoriteRepo;
        this.userRepo = userRepo;
        this.propertyRepo = propertyRepo;
    }

    // ================= ADD FAVORITE =================
    @Override
    public Favorite addFavorite(Long userId, Long propertyId) {

        Favorite existing = favoriteRepo
    .findByUser_IdAndProperty_Id(userId, propertyId)
    .orElse(null);

if (existing != null) {
    return existing;
}

        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Property property = propertyRepo.findById(propertyId)
                .orElseThrow(() -> new RuntimeException("Property not found"));

        Favorite favorite = new Favorite();
        favorite.setUser(user);
        favorite.setProperty(property);

        return favoriteRepo.save(favorite);
    }

    // ================= REMOVE FAVORITE =================
    @Override
    public void removeFavorite(Long userId, Long propertyId) {

        Favorite favorite = favoriteRepo
                .findByUser_IdAndProperty_Id(userId, propertyId)
                .orElseThrow(() -> new RuntimeException("Favorite not found"));

        favoriteRepo.delete(favorite);
    }

    // ================= GET USER FAVORITES =================
    @Override
    public List<Favorite> getUserFavorites(Long userId) {

        return favoriteRepo.findByUser_Id(userId);
    }

    // ================= COUNT =================
    @Override
    public long countFavorites(Long propertyId) {

        propertyRepo.findById(propertyId)
                .orElseThrow(() -> new RuntimeException("Property not found"));

        return favoriteRepo.countByProperty_Id(propertyId);
    }
}