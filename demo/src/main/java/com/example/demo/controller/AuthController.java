package com.example.demo.controller;

import com.example.demo.dto.*;
import com.example.demo.entity.Role;
import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.config.JwtUtil;

import lombok.RequiredArgsConstructor;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:5173")
@RequiredArgsConstructor
public class AuthController {

    private final UserRepository repo;
    private final BCryptPasswordEncoder encoder;
    private final JwtUtil jwtUtil;

   @PostMapping("/register")
public String register(@RequestBody RegisterRequest request) {

    if (repo.findByEmail(request.getEmail()).isPresent()) {
        throw new RuntimeException("Email already exists");
    }

    User user = new User();

    user.setName(request.getName());
    user.setEmail(request.getEmail());
    user.setPassword(
        encoder.encode(request.getPassword())
    );
    user.setRole(Role.USER);

    repo.save(user);

    return "Registered Successfully";
}
    @PostMapping("/login")
    public AuthResponse login(
        @RequestBody LoginRequest request
    ) {

        User user = repo.findByEmail(request.getEmail())
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        if (!encoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new RuntimeException("Invalid password");
        }

        String token =
            jwtUtil.generateToken(user.getEmail());

        return new AuthResponse(
            token,
            user.getRole().name(),
            user.getName(),
            user.getId()
        );
    }
}
