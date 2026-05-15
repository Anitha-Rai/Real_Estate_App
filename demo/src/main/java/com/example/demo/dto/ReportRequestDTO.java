package com.example.demo.dto;

import lombok.Data;

@Data
public class ReportRequestDTO {
    private Long userId;
    private Long propertyId;
    private String reason;
    private String description;
}
