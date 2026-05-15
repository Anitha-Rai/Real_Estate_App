package com.example.demo.service;

import com.example.demo.entity.Notification;
import java.util.List;

public interface NotificationService {

    void createNotification(Long userId, String title, String message, String type);

    List<Notification> getUserNotifications(Long userId);

    List<Notification> getUnreadNotifications(Long userId);

    void markAsRead(Long id);
    void broadcastNotification(
    String title,
    String message,
    String type
);
}