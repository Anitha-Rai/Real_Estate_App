package com.example.demo.service;

import com.example.demo.entity.Report;

public interface ReportService {
    Report createReport(Long userId, Long propertyId, String reason, String description);
}
