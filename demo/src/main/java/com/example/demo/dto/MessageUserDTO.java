package com.example.demo.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class MessageUserDTO {
    private Long id;
    private String name;
    private String role;
}
