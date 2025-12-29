# PFAPROJECT

Projet full-stack avec **Spring Boot** (Java 17) pour le backend et **Angular** pour le frontend.

> 📖 Pour la documentation complète des fonctionnalités, consultez [PROJECT_DOCUMENTATION.md](./PROJECT_DOCUMENTATION.md)

## 🏗️ Architecture

### Backend (Spring Boot)
- **Java 17**
- **Spring Boot 4.0.1**
- **Spring Data JPA** pour la persistance
- **H2 Database** (développement) / **MySQL** (production)
- **Lombok** pour réduire le code boilerplate
- Architecture en couches :
  - `entity` : Entités JPA
  - `dto` : Data Transfer Objects
  - `repository` : Interfaces Spring Data JPA
  - `service` : Logique métier
  - `controller` : Contrôleurs REST
  - `config` : Configuration (CORS, etc.)

### Frontend (Angular)
- **Angular 21**
- **TypeScript**
- **RxJS** pour la gestion asynchrone
- Architecture modulaire :
  - `models` : Interfaces TypeScript
  - `services` : Services HTTP
  - `components` : Composants Angular
  - Routing configuré

## 🚀 Démarrage

### Prérequis
- Java 17 ou supérieur
- Maven 3.6+
- Node.js 18+ et npm
- (Optionnel) MySQL pour la production

### Backend

1. **Naviguer vers le répertoire du projet**
   ```bash
   cd /Users/mac/Documents/PFAPROJECT
   ```

2. **Compiler et lancer l'application Spring Boot**
   ```bash
   ./mvnw spring-boot:run
   ```
   
   Ou avec Maven installé :
   ```bash
   mvn spring-boot:run
   ```

3. **L'API sera disponible sur** : `http://localhost:8080`

4. **Console H2** (développement) : `http://localhost:8080/h2-console`
   - URL JDBC: `jdbc:h2:mem:testdb`
   - Username: `sa`
   - Password: (vide)

### Frontend

1. **Naviguer vers le répertoire frontend**
   ```bash
   cd frontend
   ```

2. **Installer les dépendances** (si pas déjà fait)
   ```bash
   npm install
   ```

3. **Lancer le serveur de développement**
   ```bash
   npm start
   ```
   
   Ou :
   ```bash
   ng serve
   ```

4. **L'application sera disponible sur** : `http://localhost:4200`

## 📡 API REST

### Endpoints Utilisateurs

- `GET /api/users` - Liste tous les utilisateurs
- `GET /api/users/{id}` - Récupère un utilisateur par ID
- `POST /api/users` - Crée un nouvel utilisateur
- `PUT /api/users/{id}` - Met à jour un utilisateur
- `DELETE /api/users/{id}` - Supprime un utilisateur

### Exemple de requête POST

```json
{
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+33123456789",
  "role": "USER"
}
```

## 🗄️ Base de données

### Configuration H2 (développement)
La base de données H2 est configurée en mémoire. Les données sont perdues au redémarrage.

### Configuration MySQL (production)
Pour utiliser MySQL, modifiez `src/main/resources/application.properties` :

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/pfaproject
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect
```

## 🎨 Fonctionnalités Frontend

### Interface Moderne et Responsive
- **Design moderne** : Interface avec dégradés, ombres et animations fluides
- **Cards au lieu de tableaux** : Affichage des utilisateurs sous forme de cartes élégantes
- **Responsive Design** : Adaptation automatique aux écrans mobiles et tablettes
- **Animations** : Transitions et animations pour une meilleure expérience utilisateur

### Fonctionnalités Utilisateur
- **Liste des utilisateurs** : Affichage en grille avec cartes interactives
- **Création d'utilisateur** : Formulaire avec validation en temps réel
- **Modification d'utilisateur** : Formulaire pré-rempli avec validation
- **Suppression d'utilisateur** : Suppression avec confirmation et état de chargement
- **Messages de notification** : Alertes de succès/erreur avec auto-dismiss
- **États de chargement** : Spinners et indicateurs visuels pendant les opérations
- **Validation avancée** : Messages d'erreur contextuels et validation en temps réel
- **Badges de rôle** : Indicateurs visuels pour les rôles (ADMIN/USER)
- **Avatars générés** : Initiales des utilisateurs dans des avatars colorés

### Améliorations UX
- Navigation sticky avec effet de flou
- Boutons avec effets hover et transitions
- Messages d'erreur contextuels par champ
- Indicateurs visuels pour les champs requis
- Design cohérent avec système de couleurs moderne

## 📁 Structure du projet

```
PFAPROJECT/
├── src/
│   └── main/
│       ├── java/com/architecture/pfaproject/
│       │   ├── entity/          # Entités JPA
│       │   ├── dto/             # Data Transfer Objects
│       │   ├── repository/      # Repositories Spring Data
│       │   ├── service/         # Services métier
│       │   ├── controller/      # Contrôleurs REST
│       │   └── config/          # Configuration
│       └── resources/
│           └── application.properties
├── frontend/
│   └── src/
│       └── app/
│           ├── models/          # Modèles TypeScript
│           ├── services/        # Services HTTP
│           ├── components/      # Composants Angular
│           └── app.routes.ts   # Routes
├── pom.xml
└── README.md
```

## 🔧 Technologies utilisées

### Backend
- Spring Boot 4.0.1
- Spring Data JPA
- H2 Database
- MySQL Connector
- Lombok
- Maven

### Frontend
- Angular 21
- TypeScript
- RxJS
- Angular Router
- Angular Forms (Reactive Forms)

## 📝 Notes

- Le CORS est configuré pour permettre les requêtes depuis `http://localhost:4200`
- Les mots de passe sont stockés en clair dans cette version (à améliorer avec BCrypt en production)
- La validation des formulaires est implémentée côté frontend et backend

## 🐛 Dépannage

### Backend ne démarre pas
- Vérifiez que le port 8080 n'est pas utilisé
- Vérifiez que Java 17 est installé : `java -version`

### Frontend ne se connecte pas au backend
- Vérifiez que le backend est lancé sur le port 8080
- Vérifiez la configuration CORS dans `CorsConfig.java`

### Erreurs de compilation
- Backend : `mvn clean install`
- Frontend : `npm install` puis `npm start`

## 📄 Licence

Ce projet est un projet de démonstration.

