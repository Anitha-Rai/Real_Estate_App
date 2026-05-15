package com.example.demo.service;

import com.example.demo.entity.Transaction;

import java.util.List;

public interface PaymentService {

    String createOrder(Double amount, Long userId, Long propertyId, String type);

    String verifyPayment(String paymentId, String orderId, String signature);

    String refundPayment(Long transactionId);

    List<Transaction> getTransactionsByUser(Long userId);
}
