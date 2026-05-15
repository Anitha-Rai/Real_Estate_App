package com.example.demo.service.serviceImpl;

import com.example.demo.entity.Property;
import com.example.demo.entity.Review;
import com.example.demo.entity.User;
import com.example.demo.exception.InvalidRatingException;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.PropertyRepository;
import com.example.demo.dto.ReviewDTO;
import com.example.demo.repository.ReviewRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.ReviewService;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

@Service
public class ReviewServiceImpl implements ReviewService {

    private final ReviewRepository reviewRepo;
    private final UserRepository userRepo;
    private final PropertyRepository propertyRepo;

    public ReviewServiceImpl(ReviewRepository reviewRepo,
                            UserRepository userRepo,
                            PropertyRepository propertyRepo) {
        this.reviewRepo = reviewRepo;
        this.userRepo = userRepo;
        this.propertyRepo = propertyRepo;
    }

    // ================= ADD =================
    @Override
    public Review addReview(ReviewDTO dto) {

        if (dto.getRating() < 1 || dto.getRating() > 5) {
            throw new InvalidRatingException("Rating must be between 1 and 5");
        }

        User user = userRepo.findById(dto.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Property property = propertyRepo.findById(dto.getPropertyId())
                .orElseThrow(() -> new ResourceNotFoundException("Property not found"));

        // Prevent duplicate review
        reviewRepo.findByUserIdAndPropertyId(dto.getUserId(), dto.getPropertyId())
                .ifPresent(r -> {
                    throw new RuntimeException("You already reviewed this property");
                });

        Review review = new Review();
        review.setRating(dto.getRating());
        review.setComment(dto.getComment());
        review.setUser(user);
        review.setProperty(property);

        return reviewRepo.save(review);
    }

    // ================= GET =================
    @Override
    public Page<Review> getReviewsByProperty(Long propertyId, int page, int size) {

        propertyRepo.findById(propertyId)
                .orElseThrow(() -> new ResourceNotFoundException("Property not found"));

        return reviewRepo.findByProperty_Id(propertyId, PageRequest.of(page, size));
    }

    // ================= UPDATE =================
    @Override
    public Review updateReview(Long reviewId, Long userId, Review updatedReview) {

        Review review = reviewRepo.findById(reviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found"));

        if (!review.getUser().getId().equals(userId)) {
            throw new RuntimeException("You can update only your review");
        }

        if (updatedReview.getRating() < 1 || updatedReview.getRating() > 5) {
            throw new InvalidRatingException("Rating must be between 1 and 5");
        }

        review.setRating(updatedReview.getRating());
        review.setComment(updatedReview.getComment());

        return reviewRepo.save(review);
    }

    // ================= DELETE =================
    @Override
    public void deleteReview(Long reviewId, Long userId) {

        Review review = reviewRepo.findById(reviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found"));

        if (!review.getUser().getId().equals(userId)) {
            throw new RuntimeException("You can delete only your review");
        }

        reviewRepo.delete(review);
    }

    // ================= AVERAGE =================
    @Override
    public Double getAverageRating(Long propertyId) {

        Double avg = reviewRepo.getAverageRating(propertyId);

        return avg != null ? Math.round(avg * 10.0) / 10.0 : 0.0;
    }

    // ================= COUNT =================
    @Override
    public long getReviewCount(Long propertyId) {
        return reviewRepo.countByProperty_Id(propertyId);
    }
}