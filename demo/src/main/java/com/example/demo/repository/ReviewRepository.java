package com.example.demo.repository;

import com.example.demo.entity.Review;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.Optional;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    Page<Review> findByProperty_Id(Long propertyId, Pageable pageable);

    @Query("SELECT AVG(r.rating) FROM Review r WHERE r.property.id = :propertyId")
    Double getAverageRating(Long propertyId);

    long countByProperty_Id(Long propertyId);

    Optional<Review> findByUserIdAndPropertyId(Long userId, Long propertyId);

    @Modifying
    @Query(value = "DELETE FROM reviews WHERE property_id = :propertyId", nativeQuery = true)
    void deleteByProperty_Id(@Param("propertyId") Long propertyId);
}
