package com.example.demo.dto;

public class AdminDashboardDTO {

    // USERS
    private long totalUsers;
    private long totalAdmins;
    private long totalNormalUsers;

    // PROPERTIES
    private long totalProperties;
    private long approvedProperties;
    private long pendingProperties;
    private long rejectedProperties;

    // MESSAGES
    private long totalMessages;

    // REPORTS
    private long totalReports;
    private long pendingReports;
    private long resolvedReports;

    // TRANSACTIONS
    private long totalTransactions;
    private long successfulPayments;
    private long failedPayments;
    private long refundedPayments;

    // REVENUE
    private double totalRevenue;

    
    public AdminDashboardDTO() {
    }

    public long getTotalUsers() {
        return totalUsers;
    }

    public void setTotalUsers(long totalUsers) {
        this.totalUsers = totalUsers;
    }

    public long getTotalAdmins() {
        return totalAdmins;
    }

    public void setTotalAdmins(long totalAdmins) {
        this.totalAdmins = totalAdmins;
    }

    public long getTotalNormalUsers() {
        return totalNormalUsers;
    }

    public void setTotalNormalUsers(long totalNormalUsers) {
        this.totalNormalUsers = totalNormalUsers;
    }

    public long getTotalProperties() {
        return totalProperties;
    }

    public void setTotalProperties(long totalProperties) {
        this.totalProperties = totalProperties;
    }

    public long getApprovedProperties() {
        return approvedProperties;
    }

    public void setApprovedProperties(long approvedProperties) {
        this.approvedProperties = approvedProperties;
    }

    public long getPendingProperties() {
        return pendingProperties;
    }

    public void setPendingProperties(long pendingProperties) {
        this.pendingProperties = pendingProperties;
    }

    public long getRejectedProperties() {
        return rejectedProperties;
    }

    public void setRejectedProperties(long rejectedProperties) {
        this.rejectedProperties = rejectedProperties;
    }

    public long getTotalMessages() {
        return totalMessages;
    }

    public void setTotalMessages(long totalMessages) {
        this.totalMessages = totalMessages;
    }

    public long getTotalReports() {
        return totalReports;
    }

    public void setTotalReports(long totalReports) {
        this.totalReports = totalReports;
    }

    public long getPendingReports() {
        return pendingReports;
    }

    public void setPendingReports(long pendingReports) {
        this.pendingReports = pendingReports;
    }

    public long getResolvedReports() {
        return resolvedReports;
    }

    public void setResolvedReports(long resolvedReports) {
        this.resolvedReports = resolvedReports;
    }

    public long getTotalTransactions() {
        return totalTransactions;
    }

    public void setTotalTransactions(long totalTransactions) {
        this.totalTransactions = totalTransactions;
    }

    public long getSuccessfulPayments() {
        return successfulPayments;
    }

    public void setSuccessfulPayments(long successfulPayments) {
        this.successfulPayments = successfulPayments;
    }

    public long getFailedPayments() {
        return failedPayments;
    }

    public void setFailedPayments(long failedPayments) {
        this.failedPayments = failedPayments;
    }

    public long getRefundedPayments() {
        return refundedPayments;
    }

    public void setRefundedPayments(long refundedPayments) {
        this.refundedPayments = refundedPayments;
    }

    public double getTotalRevenue() {
        return totalRevenue;
    }

    public void setTotalRevenue(double totalRevenue) {
        this.totalRevenue = totalRevenue;
    }
}
