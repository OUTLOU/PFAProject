package com.architecture.pfaproject.controller;

import com.architecture.pfaproject.dto.ChangePasswordRequest;
import com.architecture.pfaproject.dto.UserDTO;
import com.architecture.pfaproject.service.PasswordService;
import com.architecture.pfaproject.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('USER', 'ADMIN')")
public class UserProfileController {
    
    private final UserService userService;
    private final PasswordService passwordService;
    
    @GetMapping("/profile")
    public ResponseEntity<UserDTO> getCurrentUserProfile(Authentication authentication) {
        String email = authentication.getName();
        log.debug("GET /api/user/profile - Récupération du profil de: {}", email);
        UserDTO user = userService.getUserByEmail(email);
        return ResponseEntity.ok(user);
    }
    
    @PutMapping("/profile")
    public ResponseEntity<UserDTO> updateCurrentUserProfile(
            @RequestBody UserDTO userDTO,
            Authentication authentication) {
        String email = authentication.getName();
        log.debug("PUT /api/user/profile - Mise à jour du profil de: {}", email);
        UserDTO currentUser = userService.getUserByEmail(email);
        UserDTO updatedUser = userService.updateUser(currentUser.getId(), userDTO);
        return ResponseEntity.ok(updatedUser);
    }
    
    @PostMapping("/change-password")
    public ResponseEntity<Map<String, String>> changePassword(
            @Valid @RequestBody ChangePasswordRequest request,
            Authentication authentication) {
        String email = authentication.getName();
        log.debug("POST /api/user/change-password - Changement de mot de passe pour: {}", email);
        passwordService.changePassword(email, request);
        return ResponseEntity.ok(Map.of("message", "Mot de passe modifié avec succès"));
    }
    
    @GetMapping("/users")
    public ResponseEntity<java.util.List<UserDTO>> getAllUsersPublic() {
        log.debug("GET /api/user/users - Liste publique des utilisateurs");
        java.util.List<UserDTO> users = userService.getAllUsers();
        return ResponseEntity.ok(users);
    }
}

