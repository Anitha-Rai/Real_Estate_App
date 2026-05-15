package com.example.demo.service.serviceImpl;

import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.util.List;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.repository.PropertyRepository;
import com.example.demo.entity.Property;
import com.example.demo.entity.Role;
import com.example.demo.entity.Transaction;
import com.example.demo.entity.TransactionStatus;
import com.example.demo.entity.TransactionType;
import com.example.demo.entity.User;
import com.example.demo.repository.TransactionRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.EmailService;
import com.example.demo.service.NotificationService;
import com.example.demo.service.PaymentService;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;

@Service
public class PaymentServiceImpl implements PaymentService {

    private final RazorpayClient razorpayClient;
    private final EmailService emailService;
    private final TransactionRepository txnRepo;
    private final UserRepository userRepo;
    private final PropertyRepository propertyRepo;
    private final NotificationService notificationService;
    private final String razorpayKeySecret;

    public PaymentServiceImpl(
            RazorpayClient razorpayClient,
            EmailService emailService,
            TransactionRepository txnRepo,
            UserRepository userRepo,
            PropertyRepository propertyRepo,
            NotificationService notificationService,
            @Value("${razorpay.key.secret}") String razorpayKeySecret
    ) {
        this.razorpayClient = razorpayClient;
        this.emailService = emailService;
        this.txnRepo = txnRepo;
        this.userRepo = userRepo;
        this.propertyRepo = propertyRepo;
        this.notificationService = notificationService;
        this.razorpayKeySecret = razorpayKeySecret;
    }

    @Override
    public String createOrder(Double amount, Long userId, Long propertyId, String type) {

        try {
            JSONObject options = new JSONObject();
            options.put("amount", (int) (amount * 100));
            options.put("currency", "INR");
            options.put("receipt", "txn_" + System.currentTimeMillis());

            Order order = razorpayClient.orders.create(options);

            User user = userRepo.findById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            Property property = propertyRepo.findById(propertyId)
                    .orElseThrow(() -> new RuntimeException("Property not found"));

            Transaction txn = new Transaction();
            txn.setUser(user);
            txn.setProperty(property);
            txn.setAmount(BigDecimal.valueOf(amount));
            txn.setCurrency("INR");
            txn.setPaymentId(null);
            txn.setPayerId(order.get("id"));
            txn.setStatus(TransactionStatus.CREATED);
            txn.setType(resolveTransactionType(type));
            txn.setDescription("Razorpay order created for property '" + property.getTitle() + "'");
            txn.setCreatedAt(LocalDateTime.now());

            txnRepo.save(txn);

            return order.toString();

        } catch (Exception e) {
            throw new RuntimeException("Error creating order: " + e.getMessage());
        }
    }

    @Override
    @Transactional
    public String verifyPayment(String paymentId, String orderId, String signature) {
        if (!isValidSignature(orderId, paymentId, signature)) {
            Transaction failedTxn = txnRepo.findByPayerId(orderId)
                    .orElseThrow(() -> new RuntimeException("Transaction not found"));

            failedTxn.setStatus(TransactionStatus.FAILED);
            failedTxn.setFailureReason("Invalid Razorpay signature");
            txnRepo.save(failedTxn);

            throw new RuntimeException("Invalid payment signature");
        }

        Transaction txn = txnRepo.findByPayerId(orderId)
                .orElseThrow(() -> new RuntimeException("Transaction not found"));

        txn.setPaymentId(paymentId);
        txn.setStatus(TransactionStatus.SUCCESS);
        txn.setFailureReason(null);
        txn.setUpdatedAt(LocalDateTime.now());

        txnRepo.save(txn);

        notificationService.createNotification(
                txn.getUser().getId(),
                "Payment Successful",
                "Payment of Rs. " + txn.getAmount() + " completed",
                "PAYMENT"
        );

        emailService.sendEmail(
                txn.getUser().getEmail(),
                "Payment Successful",
                "Your payment of Rs. " + txn.getAmount()
                        + " for property '" + txn.getProperty().getTitle() + "' is successful."
        );

        return "Payment verified successfully";
    }

    @Override
    @Transactional
    public String refundPayment(Long transactionId) {

        try {
            Transaction txn = txnRepo.findById(transactionId)
                    .orElseThrow(() -> new RuntimeException("Transaction not found"));

            if (txn.getPaymentId() == null) {
                return "PaymentId is NULL - Cannot refund";
            }

            JSONObject refundRequest = new JSONObject();
            refundRequest.put("amount",
                    txn.getAmount().multiply(BigDecimal.valueOf(100)).intValue());

            razorpayClient.payments.refund(txn.getPaymentId(), refundRequest);

            txn.setStatus(TransactionStatus.CANCELLED);
            txn.setUpdatedAt(LocalDateTime.now());

            txnRepo.save(txn);

            notificationService.createNotification(
                    txn.getUser().getId(),
                    "Payment Refunded",
                    "Your payment of Rs. " + txn.getAmount()
                            + " for property '" + txn.getProperty().getTitle() + "' has been refunded.",
                    "PAYMENT"
            );

            emailService.sendEmail(
                    txn.getUser().getEmail(),
                    "Refund Successful",
                    "Hi " + txn.getUser().getName()
                            + ",\n\nYour refund of Rs. " + txn.getAmount()
                            + " has been processed."
            );

            List<User> admins = userRepo.findByRole(Role.ADMIN);

            for (User admin : admins) {
                notificationService.createNotification(
                        admin.getId(),
                        "Refund Processed",
                        "Refund completed for user " + txn.getUser().getName(),
                        "ADMIN"
                );
            }

            return "Refund Successful";

        } catch (Exception e) {
            return "Refund Failed: " + e.getMessage();
        }
    }

    @Override
    public List<Transaction> getTransactionsByUser(Long userId) {
        userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return txnRepo.findDetailedHistoryByUserId(userId);
    }

    private boolean isValidSignature(String orderId, String paymentId, String signature) {
        try {
            String payload = orderId + "|" + paymentId;
            Mac sha256Hmac = Mac.getInstance("HmacSHA256");
            SecretKeySpec secretKey = new SecretKeySpec(
                    razorpayKeySecret.getBytes(StandardCharsets.UTF_8),
                    "HmacSHA256"
            );
            sha256Hmac.init(secretKey);
            byte[] hash = sha256Hmac.doFinal(payload.getBytes(StandardCharsets.UTF_8));

            StringBuilder expected = new StringBuilder();
            for (byte b : hash) {
                expected.append(String.format("%02x", b));
            }

            return expected.toString().equals(signature);
        } catch (Exception e) {
            throw new RuntimeException("Could not verify payment signature: " + e.getMessage());
        }
    }

    private TransactionType resolveTransactionType(String type) {
        if (type == null || type.isBlank()) {
            throw new RuntimeException("Transaction type is required");
        }

        String normalizedType = type.trim().toUpperCase();

        if ("BOOKING".equals(normalizedType)) {
            return TransactionType.DEPOSIT;
        }

        return TransactionType.valueOf(normalizedType);
    }
}
