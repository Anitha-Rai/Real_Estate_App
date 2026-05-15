package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.dto.AdminIndicatorDTO;
import com.example.demo.dto.AdminDashboardDTO;
import com.example.demo.entity.Property;
import com.example.demo.entity.Transaction;
import com.example.demo.entity.User;
import com.example.demo.service.AdminService;
import com.example.demo.entity.Report;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "http://localhost:5173") 
public class AdminController {

    @Autowired
    private AdminService service;

    // Dashboard API
    @GetMapping("/dashboard")
    public ResponseEntity<AdminDashboardDTO> getDashboard() {
        return ResponseEntity.ok(service.getDashboardData());
    }

    @GetMapping("/indicators")
    public ResponseEntity<AdminIndicatorDTO> getIndicators() {
        return ResponseEntity.ok(service.getAdminIndicators());
    }

    // View all properties
    @GetMapping("/properties")
    public ResponseEntity<List<Property>> getAllProperties() {
        return ResponseEntity.ok(service.getAllProperties());
    }

    //  Approve / Reject property with validation
    @PutMapping("/property/{id}/status")
    public ResponseEntity<Property> updateStatus(
            @PathVariable Long id,
            @RequestParam String status
    ) {
        if (!status.equalsIgnoreCase("APPROVED") && !status.equalsIgnoreCase("REJECTED")) {
            throw new RuntimeException("Invalid status. Use APPROVED or REJECTED");
        }
        return ResponseEntity.ok(service.updatePropertyStatus(id, status.toUpperCase()));
    }

    // Delete property
    @DeleteMapping("/property/{id}")
    public ResponseEntity<String> deleteProperty(@PathVariable Long id) {
        service.deleteProperty(id);
        return ResponseEntity.ok("Property deleted successfully");
    }

    //  Delete property if reported
    @DeleteMapping("/property/reported/{id}")
    public ResponseEntity<String> deleteReportedProperty(@PathVariable Long id) {
        service.deletePropertyIfReported(id);
        return ResponseEntity.ok("Reported property deleted successfully");
    }

    //  Get all users
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(service.getAllUsers());
    }

    //  Get user by ID
    @GetMapping("/users/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        return ResponseEntity.ok(service.getUserById(id));
    }

    //  Delete user
    @DeleteMapping("/users/{id}")
    public ResponseEntity<String> deleteUser(@PathVariable Long id) {
        service.deleteUserById(id);
        return ResponseEntity.ok("User deleted successfully");
    }

    //  Get all transactions
    @GetMapping("/transactions")
    public ResponseEntity<List<Transaction>> getAllTransactions() {
        return ResponseEntity.ok(service.getAllTransactions());
    }

    //  Transactions by user
    @GetMapping("/transactions/user/{userId}")
    public ResponseEntity<List<Transaction>> getTransactionsByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(service.getTransactionsByUser(userId));
    }

    //  Transactions by property
    @GetMapping("/transactions/property/{propertyId}")
    public ResponseEntity<List<Transaction>> getTransactionsByProperty(@PathVariable Long propertyId) {
        return ResponseEntity.ok(service.getTransactionsByProperty(propertyId));
    }
    // Get all reports
@GetMapping("/reports")
public ResponseEntity<List<Report>> getAllReports() {
    return ResponseEntity.ok(service.getAllReports());
}

// Resolve report
@PutMapping("/report/{id}/resolve")
public ResponseEntity<Report> resolveReport(
        @PathVariable Long id) {

    return ResponseEntity.ok(
        service.resolveReport(id)
    );
}
}
