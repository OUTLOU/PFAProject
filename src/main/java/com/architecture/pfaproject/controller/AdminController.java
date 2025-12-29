package com.architecture.pfaproject.controller;

import com.architecture.pfaproject.dto.UserDTO;
import com.architecture.pfaproject.service.PasswordService;
import com.architecture.pfaproject.service.UserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {
    
    private final UserService userService;
    private final PasswordService passwordService;
    
    @GetMapping("/users")
    public ResponseEntity<List<UserDTO>> getAllUsers() {
        log.debug("GET /api/admin/users - Récupération de tous les utilisateurs (Admin)");
        List<UserDTO> users = userService.getAllUsers();
        return ResponseEntity.ok(users);
    }
    
    @GetMapping("/users/{id}")
    public ResponseEntity<UserDTO> getUserById(@PathVariable Long id) {
        log.debug("GET /api/admin/users/{} - Récupération de l'utilisateur (Admin)", id);
        UserDTO user = userService.getUserById(id);
        return ResponseEntity.ok(user);
    }
    
    @PostMapping("/users")
    public ResponseEntity<UserDTO> createUser(@RequestBody UserDTO userDTO) {
        log.debug("POST /api/admin/users - Création d'un utilisateur (Admin)");
        UserDTO createdUser = userService.createUser(userDTO);
        return ResponseEntity.ok(createdUser);
    }
    
    @PutMapping("/users/{id}")
    public ResponseEntity<UserDTO> updateUser(@PathVariable Long id, @RequestBody UserDTO userDTO) {
        log.debug("PUT /api/admin/users/{} - Mise à jour de l'utilisateur (Admin)", id);
        UserDTO updatedUser = userService.updateUser(id, userDTO);
        return ResponseEntity.ok(updatedUser);
    }
    
    @DeleteMapping("/users/{id}")
    public ResponseEntity<Map<String, String>> deleteUser(@PathVariable Long id) {
        log.debug("DELETE /api/admin/users/{} - Suppression de l'utilisateur (Admin)", id);
        userService.deleteUser(id);
        return ResponseEntity.ok(Map.of("message", "Utilisateur supprimé avec succès"));
    }
    
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        log.debug("GET /api/admin/stats - Statistiques (Admin)");
        List<UserDTO> users = userService.getAllUsers();
        long totalUsers = users.size();
        long adminCount = users.stream().filter(u -> u.getRole() == com.architecture.pfaproject.entity.User.UserRole.ADMIN).count();
        long userCount = totalUsers - adminCount;
        
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalUsers", totalUsers);
        stats.put("adminCount", adminCount);
        stats.put("userCount", userCount);
        stats.put("lastUpdate", java.time.LocalDateTime.now().toString());
        
        return ResponseEntity.ok(stats);
    }
    
    @PostMapping("/users/{id}/reset-password")
    public ResponseEntity<Map<String, String>> resetUserPassword(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {
        log.debug("POST /api/admin/users/{}/reset-password - Réinitialisation du mot de passe", id);
        String newPassword = request.get("newPassword");
        if (newPassword == null || newPassword.trim().isEmpty()) {
            throw new RuntimeException("Le nouveau mot de passe est requis");
        }
        passwordService.resetPassword(id, newPassword);
        return ResponseEntity.ok(Map.of("message", "Mot de passe réinitialisé avec succès"));
    }
}

