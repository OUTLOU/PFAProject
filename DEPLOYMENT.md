# Guide de Déploiement

Ce guide vous explique comment déployer l'application PFA Project en production.

## Prérequis

- Java 17 ou supérieur
- Node.js 18+ et npm
- MySQL 8.0+ (pour la production)
- Maven 3.6+
- Serveur web (Nginx recommandé pour le frontend)

## Déploiement Backend

### 1. Configuration de la base de données

Modifiez `src/main/resources/application.properties` pour la production :

```properties
# Base de données MySQL
spring.datasource.url=jdbc:mysql://localhost:3306/pfaproject?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
spring.datasource.username=votre_utilisateur
spring.datasource.password=votre_mot_de_passe
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect

# JWT Secret (IMPORTANT: Changez cette valeur en production!)
jwt.secret=VotreSecretTresLongEtSecurisePourLaProductionAuMoins256Bits
jwt.expiration=86400000

# Server
server.port=8080

# CORS - Configurez avec votre domaine de production
# Exemple: spring.cors.allowed-origins=https://votre-domaine.com
```

### 2. Création de la base de données

```sql
CREATE DATABASE pfaproject CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'pfaproject_user'@'localhost' IDENTIFIED BY 'votre_mot_de_passe_securise';
GRANT ALL PRIVILEGES ON pfaproject.* TO 'pfaproject_user'@'localhost';
FLUSH PRIVILEGES;
```

### 3. Build de l'application

```bash
cd /Users/mac/Documents/PFAPROJECT
./mvnw clean package -DskipTests
```

Le fichier JAR sera généré dans `target/pfaproject-0.0.1-SNAPSHOT.jar`

### 4. Exécution en production

```bash
java -jar target/pfaproject-0.0.1-SNAPSHOT.jar
```

Ou avec des variables d'environnement :

```bash
export SPRING_DATASOURCE_URL=jdbc:mysql://localhost:3306/pfaproject
export SPRING_DATASOURCE_USERNAME=pfaproject_user
export SPRING_DATASOURCE_PASSWORD=votre_mot_de_passe
export JWT_SECRET=votre_secret_jwt
java -jar target/pfaproject-0.0.1-SNAPSHOT.jar
```

### 5. Configuration systemd (Linux)

Créez `/etc/systemd/system/pfaproject.service` :

```ini
[Unit]
Description=PFA Project Spring Boot Application
After=syslog.target

[Service]
User=pfaproject
ExecStart=/usr/bin/java -jar /opt/pfaproject/pfaproject-0.0.1-SNAPSHOT.jar
SuccessExitStatus=143

[Install]
WantedBy=multi-user.target
```

Activez et démarrez le service :

```bash
sudo systemctl enable pfaproject
sudo systemctl start pfaproject
sudo systemctl status pfaproject
```

## Déploiement Frontend

### 1. Build de production

```bash
cd frontend
npm install
npm run build
```

Le build sera généré dans `frontend/dist/pfaproject/`

### 2. Configuration de l'API

Modifiez les URLs dans les services Angular pour pointer vers votre backend de production :

- `frontend/src/app/services/user.service.ts`
- `frontend/src/app/services/auth.service.ts`
- `frontend/src/app/services/admin.service.ts`
- `frontend/src/app/services/user-profile.service.ts`

Ou utilisez une variable d'environnement :

```typescript
// environment.prod.ts
export const environment = {
  production: true,
  apiUrl: 'https://api.votre-domaine.com'
};
```

### 3. Déploiement avec Nginx

Créez `/etc/nginx/sites-available/pfaproject` :

```nginx
server {
    listen 80;
    server_name votre-domaine.com;

    root /var/www/pfaproject/dist/pfaproject;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Activez le site :

```bash
sudo ln -s /etc/nginx/sites-available/pfaproject /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 4. SSL avec Let's Encrypt

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d votre-domaine.com
```

## Sécurité en Production

### 1. JWT Secret

**IMPORTANT**: Changez le secret JWT en production. Utilisez une clé d'au moins 256 bits :

```bash
openssl rand -base64 64
```

### 2. CORS

Configurez CORS pour n'autoriser que votre domaine de production :

```java
// Dans CorsConfig.java
config.setAllowedOrigins(List.of("https://votre-domaine.com"));
```

### 3. HTTPS

Toujours utiliser HTTPS en production pour protéger les tokens JWT.

### 4. Variables d'environnement

Ne jamais commiter les secrets dans le code. Utilisez des variables d'environnement ou un gestionnaire de secrets.

### 5. Firewall

Configurez le firewall pour n'autoriser que les ports nécessaires :

```bash
# UFW (Ubuntu)
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 22/tcp
sudo ufw enable
```

## Monitoring

### Logs

Les logs sont disponibles dans :
- Systemd : `journalctl -u pfaproject -f`
- Fichier : Configurez `logging.file.name` dans `application.properties`

### Health Check

L'application expose un endpoint de santé (si Spring Actuator est configuré) :

```
GET http://localhost:8080/actuator/health
```

## Backup

### Base de données

Configurez des backups réguliers :

```bash
# Backup quotidien
mysqldump -u pfaproject_user -p pfaproject > backup_$(date +%Y%m%d).sql

# Restauration
mysql -u pfaproject_user -p pfaproject < backup_20240101.sql
```

## Mise à jour

### Backend

1. Arrêtez le service : `sudo systemctl stop pfaproject`
2. Sauvegardez la base de données
3. Remplacez le JAR
4. Redémarrez : `sudo systemctl start pfaproject`

### Frontend

1. Build : `npm run build`
2. Copiez les fichiers : `cp -r dist/pfaproject/* /var/www/pfaproject/dist/pfaproject/`
3. Rechargez Nginx : `sudo systemctl reload nginx`

## Dépannage

### Backend ne démarre pas

- Vérifiez les logs : `journalctl -u pfaproject -n 50`
- Vérifiez la connexion à la base de données
- Vérifiez que le port 8080 est disponible

### Frontend ne charge pas

- Vérifiez les logs Nginx : `sudo tail -f /var/log/nginx/error.log`
- Vérifiez que les fichiers sont dans le bon répertoire
- Vérifiez les permissions : `sudo chown -R www-data:www-data /var/www/pfaproject`

### Erreurs CORS

- Vérifiez la configuration CORS dans `CorsConfig.java`
- Vérifiez que l'URL du frontend correspond à celle configurée

## Support

Pour toute question ou problème, consultez :
- `README.md` : Guide de démarrage
- `TROUBLESHOOTING.md` : Guide de dépannage
- `PROJECT_DOCUMENTATION.md` : Documentation complète

