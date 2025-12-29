package com.architecture.pfaproject.config;

import com.architecture.pfaproject.dto.AlertDTO;
import com.architecture.pfaproject.entity.Alert;
import com.architecture.pfaproject.entity.Microservice;
import com.architecture.pfaproject.entity.User;
import com.architecture.pfaproject.repository.MicroserviceRepository;
import com.architecture.pfaproject.repository.UserRepository;
import com.architecture.pfaproject.service.AlertService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final MicroserviceRepository microserviceRepository;
    private final AlertService alertService;
    
    @Override
    public void run(String... args) {
        if (userRepository.count() == 0) {
            log.info("Création de l'utilisateur administrateur par défaut...");
            
            User admin = new User();
            admin.setEmail("admin@admin.com");
            admin.setFirstName("Admin");
            admin.setLastName("System");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(User.UserRole.ADMIN);
            
            userRepository.save(admin);
            log.info("✅ Administrateur créé: admin@admin.com / admin123");
            
            User user = new User();
            user.setEmail("user@user.com");
            user.setFirstName("User");
            user.setLastName("Test");
            user.setPassword(passwordEncoder.encode("user123"));
            user.setRole(User.UserRole.USER);
            
            userRepository.save(user);
            log.info("✅ Utilisateur créé: user@user.com / user123");
        }
        
        // Créer un microservice de test avec des alertes
        createTestMicroserviceWithAlerts();
    }
    
    private void createTestMicroserviceWithAlerts() {
        // Vérifier si le microservice de test existe déjà
        if (microserviceRepository.findByName("Service de Test Alertes").isPresent()) {
            log.info("ℹ️  Le microservice de test existe déjà, pas de création nécessaire");
            return;
        }
        
        log.info("🔧 Création du microservice de test avec alertes...");
        
        // Créer le microservice de test
        Microservice testMicroservice = new Microservice();
        testMicroservice.setName("Service de Test Alertes");
        testMicroservice.setUrl("http://localhost:8080/test-service");
        testMicroservice.setVersion("1.0.0");
        testMicroservice.setDescription("Microservice de démonstration pour tester les alertes");
        testMicroservice.setStatus(Microservice.ServiceStatus.UP);
        testMicroservice.setCpuUsage(85); // CPU élevé pour générer des alertes
        testMicroservice.setMemoryUsage(2048L); // 2GB de mémoire utilisée
        testMicroservice.setInstanceCount(2);
        
        Microservice savedMicroservice = microserviceRepository.save(testMicroservice);
        log.info("✅ Microservice de test créé: {} (ID: {})", savedMicroservice.getName(), savedMicroservice.getId());
        
        // Créer des alertes de test pour ce microservice
        Long microserviceId = savedMicroservice.getId();
        
        // Alerte 1: CRITICAL - CPU élevé
        AlertDTO alert1 = new AlertDTO();
        alert1.setMicroserviceId(microserviceId);
        alert1.setType(Alert.AlertType.CPU_HIGH);
        alert1.setSeverity(Alert.AlertSeverity.CRITICAL);
        alert1.setMessage("Utilisation CPU critique détectée: 95%");
        alert1.setConfidenceScore(0.92);
        alert1.setDetails("L'utilisation CPU a dépassé le seuil critique de 90% pendant plus de 5 minutes. Action recommandée: Scale-up immédiat.");
        alertService.createAlert(alert1);
        log.info("✅ Alerte CRITICAL créée: CPU élevé");
        
        // Alerte 2: HIGH - Fuite mémoire
        AlertDTO alert2 = new AlertDTO();
        alert2.setMicroserviceId(microserviceId);
        alert2.setType(Alert.AlertType.MEMORY_LEAK);
        alert2.setSeverity(Alert.AlertSeverity.HIGH);
        alert2.setMessage("Fuite mémoire détectée: utilisation croissante observée");
        alert2.setConfidenceScore(0.85);
        alert2.setDetails("La consommation mémoire augmente de manière constante (+15% par heure). Analyse des threads recommandée.");
        alertService.createAlert(alert2);
        log.info("✅ Alerte HIGH créée: Fuite mémoire");
        
        // Alerte 3: MEDIUM - Réponse lente
        AlertDTO alert3 = new AlertDTO();
        alert3.setMicroserviceId(microserviceId);
        alert3.setType(Alert.AlertType.SLOW_RESPONSE);
        alert3.setSeverity(Alert.AlertSeverity.MEDIUM);
        alert3.setMessage("Temps de réponse anormalement élevé: 2.5s (seuil: 1s)");
        alert3.setConfidenceScore(0.78);
        alert3.setDetails("Le temps de réponse moyen a augmenté de 150% sur la dernière heure. Vérification des dépendances recommandée.");
        alertService.createAlert(alert3);
        log.info("✅ Alerte MEDIUM créée: Réponse lente");
        
        // Alerte 4: LOW - Anomalie prédictive
        AlertDTO alert4 = new AlertDTO();
        alert4.setMicroserviceId(microserviceId);
        alert4.setType(Alert.AlertType.PREDICTIVE_ANOMALY);
        alert4.setSeverity(Alert.AlertSeverity.LOW);
        alert4.setMessage("Anomalie prédictive détectée dans les métriques");
        alert4.setConfidenceScore(0.65);
        alert4.setDetails("Le modèle IA a détecté une tendance anormale dans les métriques. Monitoring renforcé recommandé.");
        alertService.createAlert(alert4);
        log.info("✅ Alerte LOW créée: Anomalie prédictive");
        
        // Alerte 5: HIGH - Pic d'erreurs
        AlertDTO alert5 = new AlertDTO();
        alert5.setMicroserviceId(microserviceId);
        alert5.setType(Alert.AlertType.ERROR_SPIKE);
        alert5.setSeverity(Alert.AlertSeverity.HIGH);
        alert5.setMessage("Pic d'erreurs détecté: 50 erreurs/min (seuil: 10/min)");
        alert5.setConfidenceScore(0.88);
        alert5.setDetails("Le taux d'erreur a augmenté de 400% en 15 minutes. Vérification des logs et des dépendances critiques nécessaire.");
        alertService.createAlert(alert5);
        log.info("✅ Alerte HIGH créée: Pic d'erreurs");
        
        log.info("🎉 {} alertes créées pour le microservice de test", 5);
        log.info("📊 Vous pouvez maintenant voir les alertes dans le dashboard!");
    }
}

