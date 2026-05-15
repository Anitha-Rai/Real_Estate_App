package com.example.demo.service;

import com.example.demo.dto.ReviewDTO;
import com.example.demo.entity.Review;
import org.springframework.data.domain.Page;

public interface ReviewService {

    Review addReview(ReviewDTO dto);
    Page<Review> getReviewsByProperty(Long propertyId, int page, int size);
    Review updateReview(Long reviewId, Long userId, Review review);
    void deleteReview(Long reviewId, Long userId);
    Double getAverageRating(Long propertyId);
    long getReviewCount(Long propertyId);
}