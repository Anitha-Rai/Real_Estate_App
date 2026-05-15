package com.example.demo.dto;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ConversationDTO {
    private Long userId;
    private String name;
    private String role;
    private String lastMessage;
    private LocalDateTime lastMessageTime;
    private boolean unread;
}
