package com.example.demo.service.serviceImpl;

import com.example.demo.service.EmailService;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailServiceImpl implements EmailService {

    private final JavaMailSender mailSender;

    public EmailServiceImpl(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    @Override
    public void sendEmail(String to, String subject, String body) {

        try {
            SimpleMailMessage msg = new SimpleMailMessage();

            msg.setTo(to);
            msg.setSubject(subject);
            msg.setText(body);

            // set from
            msg.setFrom("your-email@gmail.com"); // change this

            mailSender.send(msg);

        } catch (Exception e) {
            // Prevent crash
            System.err.println("Email failed: " + e.getMessage());
        }
    }
}