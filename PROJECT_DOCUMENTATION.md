# Documentation du Projet PFAPROJECT

## 4. Objectifs du Projet

### Objectif Principal
Créer une application web full-stack moderne permettant la gestion des utilisateurs avec deux niveaux d'accès distincts : utilisateur standard et administrateur.

### Objectifs Spécifiques

#### 4.1. Objectifs Techniques
- **Architecture moderne** : Utiliser Spring Boot 4.0.1 (Java 17) pour le backend
- **Frontend réactif** : Développer une interface Angular 21 moderne et responsive
- **Sécurité** : Implémenter l'authentification JWT avec Spring Security
- **Base de données** : Utiliser JPA/Hibernate avec H2 (développement) et MySQL (production)
- **API REST** : Créer une API RESTful complète et documentée

#### 4.2. Objectifs Fonctionnels
- **Gestion des utilisateurs** : CRUD complet pour les administrateurs
- **Profil utilisateur** : Permettre aux utilisateurs de gérer leur propre profil
- **Séparation des rôles** : Implémenter un système de permissions basé sur les rôles
- **Interface intuitive** : Créer une expérience utilisateur moderne et agréable

#### 4.3. Objectifs de Sécurité
- **Authentification sécurisée** : JWT avec expiration
- **Hashage des mots de passe** : BCrypt pour la sécurité
- **Protection des routes** : Guards côté frontend et backend
- **CORS configuré** : Sécurité des requêtes cross-origin

---

## 5. Fonctionnalités Principales

### 5.1. Fonctionnalités Utilisateur

#### 5.1.1. Authentification
- **Connexion** : Formulaire de connexion avec email et mot de passe
- **Déconnexion** : Bouton de déconnexion accessible depuis la navigation
- **Session persistante** : Token JWT stocké dans le localStorage
- **Redirection automatique** : Redirection vers le dashboard après connexion

#### 5.1.2. Dashboard Utilisateur
- **Vue d'ensemble personnelle** : 
  - Affichage des informations du compte
  - Avatar généré avec initiales
  - Badge de rôle (USER/ADMIN)
  - Date de création du compte
- **Informations affichées** :
  - Nom complet
  - Email
  - Téléphone (si renseigné)
  - ID utilisateur
  - Date d'inscription

#### 5.1.3. Gestion du Profil
- **Consultation du profil** : Affichage de toutes les informations personnelles
- **Modification du profil** :
  - Modification du prénom
  - Modification du nom
  - Modification du téléphone
  - Validation en temps réel
- **Limitations** :
  - L'email n'est pas modifiable
  - Le rôle n'est pas modifiable
  - Le mot de passe nécessite un processus séparé (à implémenter)

#### 5.1.4. Consultation des Utilisateurs
- **Liste des utilisateurs** : Vue en grille avec cartes
- **Informations affichées** :
  - Nom et prénom
  - Email
  - Téléphone
  - Rôle
- **Mode lecture seule** : Pas de possibilité de modification ou suppression

#### 5.1.5. Navigation Utilisateur
- **Menu adaptatif** : Navigation selon le rôle
- **Routes disponibles** :
  - `/user` - Dashboard personnel
  - `/user/profile` - Profil et modification
  - `/users` - Liste des utilisateurs

---

### 5.2. Fonctionnalités Administrateur

#### 5.2.1. Authentification Admin
- **Connexion avec rôle ADMIN** : Même système d'authentification
- **Redirection automatique** : Vers `/admin` après connexion
- **Accès privilégié** : Accès à toutes les fonctionnalités utilisateur + admin

#### 5.2.2. Dashboard Administrateur
- **Statistiques en temps réel** :
  - Total d'utilisateurs dans le système
  - Nombre d'administrateurs
  - Nombre d'utilisateurs normaux
- **Vue d'ensemble** : Interface dédiée avec cartes de statistiques
- **Actualisation** : Bouton pour rafraîchir les données

#### 5.2.3. Gestion Complète des Utilisateurs

##### Création d'Utilisateur
- **Formulaire complet** :
  - Email (unique, validé)
  - Prénom (obligatoire)
  - Nom (obligatoire)
  - Téléphone (optionnel, format validé)
  - Rôle (USER ou ADMIN)
- **Validation** : Vérification de l'unicité de l'email
- **Génération automatique** : Mot de passe par défaut (à changer)

##### Consultation des Utilisateurs
- **Liste complète** : Tous les utilisateurs du système
- **Affichage en cartes** : Interface moderne avec grille responsive
- **Informations complètes** : Toutes les données utilisateur
- **Filtres visuels** : Badges pour distinguer les rôles

##### Modification d'Utilisateur
- **Modification complète** :
  - Tous les champs modifiables
  - Changement de rôle possible
  - Validation des données
- **Formulaire pré-rempli** : Avec les données actuelles
- **Historique** : Dates de création et modification

##### Suppression d'Utilisateur
- **Suppression sécurisée** : Confirmation avant suppression
- **Feedback visuel** : Messages de succès/erreur
- **Actualisation automatique** : Liste mise à jour après suppression

#### 5.2.4. Statistiques et Rapports
- **Endpoint dédié** : `/api/admin/stats`
- **Métriques disponibles** :
  - Total d'utilisateurs
  - Répartition par rôle
  - Évolution (à implémenter si nécessaire)

#### 5.2.5. Navigation Administrateur
- **Menu étendu** : Accès à toutes les fonctionnalités
- **Routes disponibles** :
  - `/admin` - Dashboard admin
  - `/admin/users/new` - Créer un utilisateur
  - `/admin/users/:id/edit` - Modifier un utilisateur
  - Accès également à toutes les routes utilisateur

#### 5.2.6. Permissions Administrateur
- **Accès complet** : Toutes les fonctionnalités du système
- **Gestion des rôles** : Possibilité de changer le rôle de n'importe quel utilisateur
- **Actions CRUD** : Créer, lire, modifier, supprimer tous les utilisateurs
- **Statistiques** : Accès aux données agrégées

---

## 📊 Comparaison des Fonctionnalités

| Fonctionnalité | Utilisateur | Administrateur |
|----------------|-------------|---------------|
| **Authentification** | ✅ Connexion/Déconnexion | ✅ Connexion/Déconnexion |
| **Voir son profil** | ✅ | ✅ |
| **Modifier son profil** | ✅ (limité) | ✅ (complet) |
| **Voir tous les utilisateurs** | ✅ (lecture seule) | ✅ (avec actions) |
| **Créer un utilisateur** | ❌ | ✅ |
| **Modifier un utilisateur** | ❌ | ✅ (tous) |
| **Supprimer un utilisateur** | ❌ | ✅ |
| **Changer le rôle** | ❌ | ✅ |
| **Voir les statistiques** | ❌ | ✅ |
| **Dashboard dédié** | ✅ (`/user`) | ✅ (`/admin`) |

---

## 🔧 Architecture Technique

### Backend (Spring Boot)
- **Contrôleurs** :
  - `AuthController` : Authentification (login, register)
  - `UserController` : Endpoints généraux utilisateurs
  - `UserProfileController` : Profil utilisateur
  - `AdminController` : Fonctionnalités admin
- **Services** :
  - `AuthService` : Gestion de l'authentification
  - `UserService` : Logique métier utilisateurs
- **Sécurité** :
  - `SecurityConfig` : Configuration Spring Security
  - `JwtUtil` : Génération et validation JWT
  - `JwtAuthenticationFilter` : Filtre d'authentification

### Frontend (Angular)
- **Composants** :
  - `Login` : Page de connexion
  - `UserDashboard` : Dashboard utilisateur
  - `UserProfile` : Profil utilisateur
  - `AdminDashboard` : Dashboard admin
  - `UserList` : Liste des utilisateurs
  - `UserForm` : Formulaire utilisateur
- **Services** :
  - `AuthService` : Authentification
  - `UserService` : Opérations utilisateurs
  - `UserProfileService` : Profil utilisateur
  - `AdminService` : Opérations admin
- **Guards** :
  - `authGuard` : Protection des routes authentifiées
  - `adminGuard` : Protection des routes admin

---

## 🚀 Démarrage Rapide

### Backend
```bash
./mvnw spring-boot:run
```

### Frontend
```bash
cd frontend
npm start
```

### Comptes de Test
- **Admin** : `admin@admin.com` / `admin123`
- **User** : `user@user.com` / `user123`

---

## 📝 Notes

- Les utilisateurs par défaut sont créés automatiquement au démarrage
- Les mots de passe sont hashés avec BCrypt
- Les tokens JWT expirent après 24 heures
- Toutes les routes sont protégées par Spring Security
- Le frontend utilise des guards pour protéger les routes

