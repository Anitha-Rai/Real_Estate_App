package com.example.demo.service.serviceImpl;

import com.example.demo.entity.Notification;
import com.example.demo.entity.NotificationType;
import com.example.demo.entity.User;
import com.example.demo.repository.NotificationRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.NotificationService;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class NotificationServiceImpl implements NotificationService {

    private final NotificationRepository repo;
    private final UserRepository userRepo;

    public NotificationServiceImpl(NotificationRepository repo, UserRepository userRepo) {
        this.repo = repo;
        this.userRepo = userRepo;
    }

    @Override
    public void createNotification(Long userId, String title, String message, String type) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Notification notification = new Notification();
        notification.setUser(user);
        notification.setTitle(title);
        notification.setMessage(message);
        notification.setType(resolveNotificationType(type));
        notification.setTimestamp(LocalDateTime.now());

        repo.save(notification);
    }

    @Override
    public List<Notification> getUserNotifications(Long userId) {
        return repo.findByUser_IdOrderByTimestampDesc(userId);
    }

    @Override
    public List<Notification> getUnreadNotifications(Long userId) {
        return repo.findByUser_IdAndReadFalse(userId);
    }

    @Override
    public void markAsRead(Long id) {
        Notification notification = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found"));

        notification.setRead(true);
        repo.save(notification);
    }

    @Override
    public void broadcastNotification(String title, String message, String type) {
        List<User> users = userRepo.findAll();

        for (User user : users) {
            Notification notification = new Notification();
            notification.setUser(user);
            notification.setTitle(title);
            notification.setMessage(message);
            notification.setType(resolveNotificationType(type));
            notification.setTimestamp(LocalDateTime.now());

            repo.save(notification);
        }
    }

    private NotificationType resolveNotificationType(String type) {
        if (type == null || type.isBlank()) {
            return NotificationType.MESSAGE;
        }

        String normalized = type.trim().toUpperCase();

        return switch (normalized) {
            case "REPORT" -> NotificationType.PROPERTY;
            case "ADMIN" -> NotificationType.MESSAGE;
            default -> {
                try {
                    yield NotificationType.valueOf(normalized);
                } catch (IllegalArgumentException exception) {
                    yield NotificationType.MESSAGE;
                }
            }
        };
    }
}
