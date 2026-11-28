package com.klu.authservice.controller;

import com.klu.authservice.dto.LoginRequest;
import com.klu.authservice.entity.User;
import com.klu.authservice.service.AuthService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")

public class AuthController {

    private final AuthService service;

    public AuthController(AuthService service) {
        this.service = service;
    }

    @PostMapping("/register")
    public ResponseEntity<String> register(
            @RequestBody User user) {

        return ResponseEntity.ok(
                service.register(user)
        );
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(
            @RequestBody LoginRequest request) {

        return ResponseEntity.ok(
                service.login(
                        request.getUsername(),
                        request.getPassword()
                )
        );
    }
}