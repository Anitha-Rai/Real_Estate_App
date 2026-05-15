package com.example.demo.controller;

import com.example.demo.entity.Notification;
import com.example.demo.service.NotificationService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/notifications")
@CrossOrigin(origins = "http://localhost:5173") 
public class NotificationController {

    private final NotificationService service;

    public NotificationController(NotificationService service) {
        this.service = service;
    }

    //  GET ALL NOTIFICATIONS
    @GetMapping("/{userId}")
    public ResponseEntity<List<Notification>> getAll(@PathVariable Long userId) {
        return ResponseEntity.ok(service.getUserNotifications(userId));
    }

    //  GET UNREAD NOTIFICATIONS
    @GetMapping("/unread/{userId}")
    public ResponseEntity<List<Notification>> getUnread(@PathVariable Long userId) {
        return ResponseEntity.ok(service.getUnreadNotifications(userId));
    }

    //  MARK AS READ
    @PutMapping("/read/{id}")
    public ResponseEntity<String> markRead(@PathVariable Long id) {
        service.markAsRead(id);
        return ResponseEntity.ok("Marked as read");
    }

// SEND TO SINGLE USER
@PostMapping("/send/{userId}")
public ResponseEntity<String> sendNotification(
        @PathVariable Long userId,
        @RequestParam String title,
        @RequestParam String message,
        @RequestParam String type) {

    service.createNotification(
        userId, title, message, type
    );

    return ResponseEntity.ok("Notification sent");
}

// BROADCAST TO ALL USERS
@PostMapping("/broadcast")
public ResponseEntity<String> broadcast(
        @RequestParam String title,
        @RequestParam String message,
        @RequestParam String type) {

    service.broadcastNotification(
        title, message, type
    );

    return ResponseEntity.ok("Broadcast sent");
}
}