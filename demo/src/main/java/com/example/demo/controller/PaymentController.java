package com.example.demo.controller;

import com.example.demo.service.PaymentService;
import com.example.demo.entity.Transaction;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/payment")
@CrossOrigin(origins = "http://localhost:5173") 
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    //  CREATE ORDER
    @PostMapping("/create-order")
    public ResponseEntity<String> createOrder(
            @RequestParam Double amount,
            @RequestParam Long userId,
            @RequestParam Long propertyId,
            @RequestParam String type
    ) {
        if (amount == null || amount <= 0) {
            throw new RuntimeException("Invalid amount");
        }

        return ResponseEntity.ok(
                paymentService.createOrder(amount, userId, propertyId, type)
        );
    }

    //  VERIFY PAYMENT
    @PostMapping("/verify")
    public ResponseEntity<String> verifyPayment(
            @RequestParam String paymentId,
            @RequestParam String orderId,
            @RequestParam String signature
    ) {
        return ResponseEntity.ok(
                paymentService.verifyPayment(paymentId, orderId, signature)
        );
    }

    //  REFUND PAYMENT
    @PostMapping("/refund/{txnId}")
    public ResponseEntity<String> refund(@PathVariable Long txnId) {
        return ResponseEntity.ok(
                paymentService.refundPayment(txnId)
        );
    }

    @GetMapping("/history/{userId}")
    public ResponseEntity<List<Transaction>> getUserPaymentHistory(@PathVariable Long userId) {
        return ResponseEntity.ok(paymentService.getTransactionsByUser(userId));
    }
}
