package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Data
@Table(name = "messages")
public class Message {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    //  SENDER
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sender_id")
    @EqualsAndHashCode.Exclude
    @ToString.Exclude
    private User sender;

    //  RECEIVER
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "receiver_id")
    @EqualsAndHashCode.Exclude
    @ToString.Exclude
    private User receiver;

    // PROPERTY (optional)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "property_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    @EqualsAndHashCode.Exclude
    @ToString.Exclude
    private Property property;

    @Column(columnDefinition = "TEXT")
    private String content;

    private LocalDateTime timestamp;

   @Column(name = "is_read")
private boolean read;
    private boolean deleted = false;

    // Auto timestamp
    @PrePersist
    public void prePersist() {
        this.timestamp = LocalDateTime.now();
    }
}