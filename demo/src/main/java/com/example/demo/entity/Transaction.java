package com.example.demo.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Entity
@Data
@Table(name = "transactions")
public class Transaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    //  MONEY FIX
    private BigDecimal amount;

    private String currency;

    private String paymentId;
    private String payerId;

    //  ENUM STATUS
    @Enumerated(EnumType.STRING)
    private TransactionStatus status;

    //  ENUM TYPE
    @Enumerated(EnumType.STRING)
    private TransactionType type;

    @Column(columnDefinition = "TEXT")
    private String description;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @Column(columnDefinition = "TEXT")
    private String failureReason;

    // USER
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    @JsonIgnoreProperties({"transactions", "properties", "reviews", "favorites"})
    @EqualsAndHashCode.Exclude
    @ToString.Exclude
    private User user;

    // PROPERTY
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "property_id")
    @JsonIgnoreProperties({"transactions", "user", "reviews", "favorites"})
    @EqualsAndHashCode.Exclude
    @ToString.Exclude
    private Property property;

    //  Auto timestamps
    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}