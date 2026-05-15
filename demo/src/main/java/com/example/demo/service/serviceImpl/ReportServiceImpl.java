package com.example.demo.service.serviceImpl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.entity.Property;
import com.example.demo.entity.Report;
import com.example.demo.entity.ReportReason;
import com.example.demo.entity.Role;
import com.example.demo.entity.User;
import com.example.demo.repository.PropertyRepository;
import com.example.demo.repository.ReportRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.NotificationService;
import com.example.demo.service.ReportService;

@Service
public class ReportServiceImpl implements ReportService {

    private final ReportRepository reportRepo;
    private final UserRepository userRepo;
    private final PropertyRepository propertyRepo;
    private final NotificationService notificationService;

    public ReportServiceImpl(
            ReportRepository reportRepo,
            UserRepository userRepo,
            PropertyRepository propertyRepo,
            NotificationService notificationService
    ) {
        this.reportRepo = reportRepo;
        this.userRepo = userRepo;
        this.propertyRepo = propertyRepo;
        this.notificationService = notificationService;
    }

    @Override
    public Report createReport(Long userId, Long propertyId, String reason, String description) {
        if (reason == null || reason.isBlank()) {
            throw new RuntimeException("Report reason is required");
        }

        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Property property = propertyRepo.findById(propertyId)
                .orElseThrow(() -> new RuntimeException("Property not found"));

        Report report = new Report();
        report.setUser(user);
        report.setProperty(property);
        report.setReason(ReportReason.valueOf(reason.trim().toUpperCase()));
        report.setDescription(description == null ? "" : description.trim());
        report.setReportedByRole("USER");

        Report savedReport = reportRepo.save(report);

        List<User> admins = userRepo.findByRole(Role.ADMIN);
        for (User admin : admins) {
            try {
                notificationService.createNotification(
                        admin.getId(),
                        "New Property Report",
                        "Property '" + property.getTitle() + "' was reported by " + user.getName() + ".",
                        "REPORT"
                );
            } catch (Exception exception) {
                exception.printStackTrace();
            }
        }

        return savedReport;
    }
}
