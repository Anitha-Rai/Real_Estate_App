package com.example.demo.dto;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class MessageResponseDTO {
    private Long id;
    private MessageUserDTO sender;
    private MessageUserDTO receiver;
    private Long propertyId;
    private String propertyTitle;
    private String content;
    private LocalDateTime timestamp;
    private boolean read;
}
