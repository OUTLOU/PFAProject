package com.architecture.pfaproject.controller;

import com.architecture.pfaproject.dto.UserDTO;
import com.architecture.pfaproject.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
// CORS est géré globalement par CorsConfig, pas besoin d'annotation ici
public class UserController {
    
    private final UserService userService;
    
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "OK");
        response.put("message", "Backend is running");
        return ResponseEntity.ok(response);
    }
    
    @GetMapping
    public ResponseEntity<List<UserDTO>> getAllUsers() {
        log.debug("GET /api/users - Récupération de tous les utilisateurs");
        List<UserDTO> users = userService.getAllUsers();
        return ResponseEntity.ok(users);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<UserDTO> getUserById(@PathVariable Long id) {
        log.debug("GET /api/users/{} - Récupération de l'utilisateur", id);
        UserDTO user = userService.getUserById(id);
        return ResponseEntity.ok(user);
    }
    
    @PostMapping
    public ResponseEntity<UserDTO> createUser(@Valid @RequestBody UserDTO userDTO) {
        log.debug("POST /api/users - Création d'un nouvel utilisateur: {}", userDTO.getEmail());
        try {
            UserDTO createdUser = userService.createUser(userDTO);
            log.info("Utilisateur créé avec succès: {}", createdUser.getEmail());
            return ResponseEntity.status(HttpStatus.CREATED).body(createdUser);
        } catch (Exception e) {
            log.error("Erreur lors de la création de l'utilisateur: {}", e.getMessage(), e);
            throw e; // L'exception sera gérée par GlobalExceptionHandler
        }
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<UserDTO> updateUser(@PathVariable Long id, @RequestBody UserDTO userDTO) {
        log.debug("PUT /api/users/{} - Mise à jour de l'utilisateur", id);
        try {
            UserDTO updatedUser = userService.updateUser(id, userDTO);
            log.info("Utilisateur mis à jour avec succès: {}", updatedUser.getEmail());
            return ResponseEntity.ok(updatedUser);
        } catch (Exception e) {
            log.error("Erreur lors de la mise à jour de l'utilisateur: {}", e.getMessage(), e);
            throw e;
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        log.debug("DELETE /api/users/{} - Suppression de l'utilisateur", id);
        userService.deleteUser(id);
        log.info("Utilisateur supprimé avec succès: {}", id);
        return ResponseEntity.noContent().build();
    }
}

