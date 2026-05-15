package com.example.demo.repository;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.demo.entity.Cart;

public interface CartRepository extends JpaRepository<Cart, Long> {

    Optional<Cart> findByUser_IdAndProperty_Id(Long userId, Long propertyId);

    Page<Cart> findByUser_Id(Long userId, Pageable pageable);

    long countByProperty_Id(Long propertyId);

    void deleteByUser_IdAndProperty_Id(Long userId, Long propertyId);

    @Modifying
    @Query(value = "DELETE FROM cart WHERE property_id = :propertyId", nativeQuery = true)
    void deleteByProperty_Id(@Param("propertyId") Long propertyId);
}
