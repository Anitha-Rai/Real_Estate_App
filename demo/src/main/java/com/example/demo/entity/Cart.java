package com.example.demo.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Entity
@Data
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
@Table(name = "cart",
       uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "property_id"}))
public class Cart {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // USER
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "properties", "reviews", "favorites", "cartItems", "transactions"})
    @EqualsAndHashCode.Exclude
    @ToString.Exclude
    private User user;

    // PROPERTY
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "property_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "user", "reviews", "favorites"})
    @EqualsAndHashCode.Exclude
    @ToString.Exclude
    private Property property;
}
