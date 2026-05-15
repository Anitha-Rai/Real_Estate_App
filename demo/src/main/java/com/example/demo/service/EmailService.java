package com.example.demo.service;

public interface EmailService {

    // Send plain text email
    void sendEmail(String to, String subject, String body);
}