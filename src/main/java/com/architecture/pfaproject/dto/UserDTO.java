package com.architecture.pfaproject.dto;

import com.architecture.pfaproject.entity.User;
import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserDTO {

    private Long id;

    @Email(message = "Email invalide")
    @NotBlank(message = "Email requis")
    private String email;

    @NotBlank(message = "Prénom requis")
    @Size(min = 2, max = 50)
    private String firstName;

    @NotBlank(message = "Nom requis")
    @Size(min = 2, max = 50)
    private String lastName;

    // 🇲🇦 Maroc
    @Pattern(
            regexp = "^(\\+212|0)(6|7)[0-9]{8}$",
            message = "Numéro marocain invalide"
    )
    private String phone;

    @NotNull(message = "Rôle requis")
    private User.UserRole role;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
