package com.architecture.pfaproject.controller;

import com.architecture.pfaproject.dto.LoginRequest;
import com.architecture.pfaproject.dto.LoginResponse;
import com.architecture.pfaproject.dto.UserDTO;
import com.architecture.pfaproject.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthController {
    
    private final AuthService authService;
    
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest loginRequest) {
        log.info("Tentative de connexion pour: {}", loginRequest.getEmail());
        LoginResponse response = authService.login(loginRequest);
        log.info("Connexion réussie pour: {}", loginRequest.getEmail());
        return ResponseEntity.ok(response);
    }
    
    @PostMapping("/register")
    public ResponseEntity<UserDTO> register(@Valid @RequestBody UserDTO userDTO) {
        log.info("Inscription d'un nouvel utilisateur: {}", userDTO.getEmail());
        UserDTO createdUser = authService.register(userDTO);
        return ResponseEntity.ok(createdUser);
    }
}

