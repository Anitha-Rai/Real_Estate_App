package com.example.demo.dto;

public class AdminIndicatorDTO {

    private long totalNormalUsers;
    private long unreadUserMessages;
    private long pendingReports;

    public AdminIndicatorDTO() {
    }

    public AdminIndicatorDTO(long totalNormalUsers, long unreadUserMessages, long pendingReports) {
        this.totalNormalUsers = totalNormalUsers;
        this.unreadUserMessages = unreadUserMessages;
        this.pendingReports = pendingReports;
    }

    public long getTotalNormalUsers() {
        return totalNormalUsers;
    }

    public void setTotalNormalUsers(long totalNormalUsers) {
        this.totalNormalUsers = totalNormalUsers;
    }

    public long getUnreadUserMessages() {
        return unreadUserMessages;
    }

    public void setUnreadUserMessages(long unreadUserMessages) {
        this.unreadUserMessages = unreadUserMessages;
    }

    public long getPendingReports() {
        return pendingReports;
    }

    public void setPendingReports(long pendingReports) {
        this.pendingReports = pendingReports;
    }
}
