package com.example.demo.service;

import java.util.List;

import com.example.demo.dto.AdminIndicatorDTO;
import com.example.demo.dto.AdminDashboardDTO;
import com.example.demo.entity.Property;
import com.example.demo.entity.Transaction;
import com.example.demo.entity.User;
import com.example.demo.entity.Report;

public interface AdminService {

    // ================= DASHBOARD =================
    AdminDashboardDTO getDashboardData();
    AdminIndicatorDTO getAdminIndicators();

    // ================= PROPERTIES =================
    List<Property> getAllProperties();
    Property updatePropertyStatus(Long id, String status);
    void deleteProperty(Long id);
    void deletePropertyIfReported(Long propertyId);

    // ================= USERS =================
    List<User> getAllUsers();
    User getUserById(Long id);
    void deleteUserById(Long userId);

    // ================= TRANSACTIONS =================
    List<Transaction> getAllTransactions();
    List<Transaction> getTransactionsByUser(Long userId);
    List<Transaction> getTransactionsByProperty(Long propertyId);

    // REPORTS
    List<Report> getAllReports();
    Report resolveReport(Long id);
}
