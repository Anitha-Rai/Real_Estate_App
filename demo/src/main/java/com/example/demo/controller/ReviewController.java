package com.example.demo.controller;

import com.example.demo.dto.ReviewDTO;
import com.example.demo.entity.Review;
import com.example.demo.service.ReviewService;
import jakarta.validation.Valid;

import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/reviews")
@CrossOrigin(origins = "http://localhost:5173") 
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    //  ADD REVIEW
    @PostMapping
    public ResponseEntity<Review> addReview(@Valid @RequestBody ReviewDTO dto) {

        if (dto == null || dto.getRating() < 1 || dto.getRating() > 5) {
            throw new RuntimeException("Rating must be between 1 and 5");
        }

        return ResponseEntity.ok(reviewService.addReview(dto));
    }

    //  PAGINATION API
    @GetMapping("/property/{propertyId}")
    public ResponseEntity<Page<Review>> getReviews(
            @PathVariable Long propertyId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {

        return ResponseEntity.ok(
                reviewService.getReviewsByProperty(propertyId, page, size)
        );
    }

    //  UPDATE REVIEW (use DTO instead of entity)
    @PutMapping("/{reviewId}")
    public ResponseEntity<Review> updateReview(
            @PathVariable Long reviewId,
            @RequestParam Long userId,
            @RequestBody Review review) {

        return ResponseEntity.ok(
                reviewService.updateReview(reviewId, userId, review)
        );
    }

    //  DELETE REVIEW
    @DeleteMapping("/{reviewId}")
    public ResponseEntity<String> deleteReview(
            @PathVariable Long reviewId,
            @RequestParam Long userId) {

        reviewService.deleteReview(reviewId, userId);
        return ResponseEntity.ok("Review deleted successfully");
    }

    //  AVERAGE RATING
    @GetMapping("/property/{propertyId}/average-rating")
    public ResponseEntity<Double> getAverageRating(@PathVariable Long propertyId) {
        return ResponseEntity.ok(reviewService.getAverageRating(propertyId));
    }

    //  REVIEW COUNT
    @GetMapping("/property/{propertyId}/count")
    public ResponseEntity<Long> getReviewCount(@PathVariable Long propertyId) {
        return ResponseEntity.ok(reviewService.getReviewCount(propertyId));
    }
}