package com.example.demo.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.ReportRequestDTO;
import com.example.demo.service.ReportService;

@RestController
@RequestMapping("/reports")
@CrossOrigin(origins = "http://localhost:5173")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> createReport(@RequestBody ReportRequestDTO request) {
        if (request.getUserId() == null || request.getPropertyId() == null) {
            throw new RuntimeException("UserId and PropertyId are required");
        }

        reportService.createReport(
                request.getUserId(),
                request.getPropertyId(),
                request.getReason(),
                request.getDescription()
        );

        return ResponseEntity.ok(Map.of("message", "Report submitted successfully"));
    }
}
