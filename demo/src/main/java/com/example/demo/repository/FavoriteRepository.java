package com.example.demo.repository;

import com.example.demo.entity.Favorite;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.List;

public interface FavoriteRepository extends JpaRepository<Favorite, Long> {

    Optional<Favorite> findByUser_IdAndProperty_Id(Long userId, Long propertyId);

    void deleteByUser_IdAndProperty_Id(Long userId, Long propertyId);

    long countByProperty_Id(Long propertyId);

    List<Favorite> findByUser_Id(Long userId);

    @Modifying
    @Query(value = "DELETE FROM favorites WHERE property_id = :propertyId", nativeQuery = true)
    void deleteByProperty_Id(@Param("propertyId") Long propertyId);
}
