package com.example.demo.service.serviceImpl;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.repository.PropertyRepository;
import com.example.demo.dto.AdminIndicatorDTO;
import com.example.demo.dto.AdminDashboardDTO;
import com.example.demo.entity.Property;
import com.example.demo.entity.Report;
import com.example.demo.entity.ReportStatus;
import com.example.demo.entity.Role;
import com.example.demo.entity.Transaction;
import com.example.demo.entity.TransactionStatus;
import com.example.demo.entity.User;
import com.example.demo.exception.InvalidReportException;
import com.example.demo.repository.MessageRepository;
import com.example.demo.repository.FavoriteRepository;
import com.example.demo.repository.ReportRepository;
import com.example.demo.repository.TransactionRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.repository.CartRepository;
import com.example.demo.repository.ReviewRepository;
import com.example.demo.service.AdminService;
import com.example.demo.service.EmailService;
import com.example.demo.service.NotificationService;

@Service
public class AdminServiceImpl implements AdminService {

    private final UserRepository userRepo;
    private final NotificationService notificationService;
    private final EmailService emailService;
    private final PropertyRepository propertyRepo;
    private final MessageRepository messageRepo;
    private final ReportRepository reportRepo;
    private final TransactionRepository transactionRepo;
    private final FavoriteRepository favoriteRepo;
    private final CartRepository cartRepo;
    private final ReviewRepository reviewRepo;

    public AdminServiceImpl(
            UserRepository userRepo,
            NotificationService notificationService,
            EmailService emailService,
            PropertyRepository propertyRepo,
            MessageRepository messageRepo,
            ReportRepository reportRepo,
            TransactionRepository transactionRepo,
            FavoriteRepository favoriteRepo,
            CartRepository cartRepo,
            ReviewRepository reviewRepo
    ) {
        this.userRepo = userRepo;
        this.notificationService = notificationService;
        this.emailService = emailService;
        this.propertyRepo = propertyRepo;
        this.messageRepo = messageRepo;
        this.reportRepo = reportRepo;
        this.transactionRepo = transactionRepo;
        this.favoriteRepo = favoriteRepo;
        this.cartRepo = cartRepo;
        this.reviewRepo = reviewRepo;
    }

    // ================= DASHBOARD =================
    @Override
    public AdminDashboardDTO getDashboardData() {

        AdminDashboardDTO dto = new AdminDashboardDTO();

        // USERS
        dto.setTotalUsers(userRepo.count());
        dto.setTotalAdmins(userRepo.countByRole(Role.ADMIN));
        dto.setTotalNormalUsers(userRepo.countByRole(Role.USER));

        // PROPERTIES
        dto.setTotalProperties(propertyRepo.count());
        dto.setApprovedProperties(propertyRepo.countByStatus("APPROVED"));
        dto.setPendingProperties(propertyRepo.countByStatus("PENDING"));
        dto.setRejectedProperties(propertyRepo.countByStatus("REJECTED"));

        // MESSAGES
        dto.setTotalMessages(messageRepo.count());

        // REPORTS
        dto.setTotalReports(reportRepo.count());
        dto.setPendingReports(reportRepo.countByStatus(ReportStatus.PENDING));
        dto.setResolvedReports(reportRepo.countByStatus(ReportStatus.RESOLVED));

        // TRANSACTIONS
        dto.setTotalTransactions(transactionRepo.count());
        dto.setSuccessfulPayments(transactionRepo.countByStatus(TransactionStatus.SUCCESS));
        dto.setFailedPayments(transactionRepo.countByStatus(TransactionStatus.FAILED));
        dto.setRefundedPayments(transactionRepo.countByStatus(TransactionStatus.CANCELLED));

        // REVENUE
        double revenue = transactionRepo.findAll().stream()
                .filter(t -> t.getStatus() == TransactionStatus.SUCCESS)
                .map(t -> t.getAmount().doubleValue())
                .reduce(0.0, Double::sum);

        dto.setTotalRevenue(revenue);

        return dto;
    }

    @Override
    public AdminIndicatorDTO getAdminIndicators() {
        return new AdminIndicatorDTO(
                userRepo.countByRole(Role.USER),
                messageRepo.countUnreadMessagesByRoles(Role.ADMIN, Role.USER),
                reportRepo.countByStatus(ReportStatus.PENDING)
        );
    }

    // ================= TRANSACTIONS =================
    @Override
    public List<Transaction> getAllTransactions() {
        return transactionRepo.findAll();
    }

    @Override
    public List<Transaction> getTransactionsByUser(Long userId) {
        return transactionRepo.findByUser_Id(userId);
    }

    @Override
    public List<Transaction> getTransactionsByProperty(Long propertyId) {
        return transactionRepo.findByProperty_Id(propertyId);
    }

    // ================= PROPERTIES =================
    @Override
    public List<Property> getAllProperties() {
        return propertyRepo.findAll();
    }

    @Override
    public Property updatePropertyStatus(Long id, String status) {

        Property property = propertyRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Property not found"));

        property.setStatus(status);
        Property updated = propertyRepo.save(property);

        User owner = property.getUser();

        String title;
        String message;

        if ("APPROVED".equalsIgnoreCase(status)) {
            title = "Property Approved";
            message = "Your property '" + property.getTitle() + "' has been approved and is now live.";
        } else if ("REJECTED".equalsIgnoreCase(status)) {
            title = "Property Rejected";
            message = "Your property '" + property.getTitle() + "' has been rejected by admin.";
        } else {
            title = "Property Status Updated";
            message = "Status of your property '" + property.getTitle() + "' is now: " + status;
        }

        if (owner != null) {
            notificationService.createNotification(
                    owner.getId(),
                    title,
                    message,
                    "PROPERTY"
            );

            emailService.sendEmail(
                    owner.getEmail(),
                    title,
                    message
            );
        }

        return updated;
    }

    // ================= DELETE PROPERTY =================
    @Override
    @Transactional
    public void deleteProperty(Long id) {

        if (!propertyRepo.existsById(id)) {
            throw new RuntimeException("Property not found");
        }

        messageRepo.deleteByProperty_Id(id);
        reportRepo.deleteByProperty_Id(id);
        favoriteRepo.deleteByProperty_Id(id);
        cartRepo.deleteByProperty_Id(id);
        reviewRepo.deleteByProperty_Id(id);
        transactionRepo.deleteByProperty_Id(id);
        propertyRepo.deleteById(id);
    }

    // DELETE IF REPORTED
    @Override
    @Transactional
    public void deletePropertyIfReported(Long propertyId) {

        long userReports = reportRepo.countByProperty_IdAndReportedByRole(propertyId, "USER");

        if (userReports == 0) {
            throw new InvalidReportException("Property reported only by user can be deleted");
        }

        messageRepo.deleteByProperty_Id(propertyId);
        reportRepo.deleteByProperty_Id(propertyId);
        favoriteRepo.deleteByProperty_Id(propertyId);
        cartRepo.deleteByProperty_Id(propertyId);
        reviewRepo.deleteByProperty_Id(propertyId);
        transactionRepo.deleteByProperty_Id(propertyId);
        propertyRepo.deleteById(propertyId);
    }

    // ================= USERS =================
    @Override
    public List<User> getAllUsers() {
        return userRepo.findAll();
    }

    @Override
    public User getUserById(Long id) {
        return userRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
    @Override
public List<Report> getAllReports() {
    return reportRepo.findAll();
}

@Override
public Report resolveReport(Long id) {

    Report report = reportRepo.findById(id)
        .orElseThrow(() ->
            new RuntimeException("Report not found"));

    report.setStatus(ReportStatus.RESOLVED);

    return reportRepo.save(report);
}

    @Override
    @Transactional
    public void deleteUserById(Long userId) {

        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getProperties() != null) {
            for (Property property : user.getProperties()) {
                property.setUser(null);
            }
        }

        userRepo.delete(user);
    }
}
