# Fonctionnalités Administrateur

## 🎯 Vue d'ensemble

Le système d'administration a été entièrement implémenté avec authentification JWT, gestion des rôles et interface dédiée pour les administrateurs.

## 🔐 Authentification

### Backend
- **Spring Security** configuré avec JWT
- **JwtUtil** : Génération et validation des tokens JWT
- **JwtAuthenticationFilter** : Filtre pour valider les tokens sur chaque requête
- **BCrypt** : Hashage sécurisé des mots de passe

### Frontend
- **AuthService** : Gestion de l'authentification et du token
- **Composant Login** : Interface de connexion
- **Guards** : Protection des routes (authGuard, adminGuard)
- **Intercepteur HTTP** : Ajout automatique du token JWT aux requêtes

## 👑 Fonctionnalités Administrateur

### Endpoints Backend (`/api/admin`)
- `GET /api/admin/users` - Liste tous les utilisateurs
- `GET /api/admin/users/{id}` - Détails d'un utilisateur
- `POST /api/admin/users` - Créer un utilisateur
- `PUT /api/admin/users/{id}` - Modifier un utilisateur
- `DELETE /api/admin/users/{id}` - Supprimer un utilisateur
- `GET /api/admin/stats` - Statistiques (total, admins, users)

### Interface Frontend
- **Dashboard Admin** (`/admin`) : Vue d'ensemble avec statistiques
- **Gestion des utilisateurs** : CRUD complet
- **Navigation conditionnelle** : Menu adapté selon le rôle

## 🔑 Comptes par défaut

Au démarrage de l'application, deux comptes sont créés automatiquement :

### Administrateur
- **Email** : `admin@admin.com`
- **Mot de passe** : `admin123`
- **Rôle** : ADMIN

### Utilisateur
- **Email** : `user@user.com`
- **Mot de passe** : `user123`
- **Rôle** : USER

## 🛡️ Sécurité

### Protection des routes
- Routes publiques : `/api/auth/**`, `/api/users/health`
- Routes authentifiées : `/api/users/**` (ADMIN ou USER)
- Routes admin uniquement : `/api/admin/**` (ADMIN seulement)

### Frontend
- `authGuard` : Vérifie que l'utilisateur est connecté
- `adminGuard` : Vérifie que l'utilisateur est ADMIN
- Redirection automatique vers `/login` si non authentifié

## 📱 Routes Frontend

- `/login` - Page de connexion (publique)
- `/users` - Liste des utilisateurs (authentifié)
- `/admin` - Dashboard administrateur (ADMIN uniquement)
- `/admin/users/new` - Créer un utilisateur (ADMIN)
- `/admin/users/:id/edit` - Modifier un utilisateur (ADMIN)

## 🚀 Utilisation

1. **Démarrer le backend** :
   ```bash
   ./mvnw spring-boot:run
   ```

2. **Démarrer le frontend** :
   ```bash
   cd frontend
   npm start
   ```

3. **Se connecter** :
   - Aller sur `http://localhost:4200/login`
   - Utiliser `admin@admin.com` / `admin123`
   - Accéder au dashboard admin

## 📊 Statistiques Admin

Le dashboard affiche :
- **Total Utilisateurs** : Nombre total d'utilisateurs
- **Administrateurs** : Nombre d'admins
- **Utilisateurs** : Nombre d'utilisateurs normaux

## 🔧 Configuration

### JWT
- Secret : Configuré dans `application.properties`
- Expiration : 24 heures par défaut
- Algorithme : HS256

### CORS
- Autorise tous les ports localhost pour le développement
- Configuration dans `CorsConfig.java`

## 📝 Notes

- Les mots de passe sont hashés avec BCrypt
- Les tokens JWT sont stockés dans `localStorage`
- La session persiste même après fermeture du navigateur
- Les routes sont protégées côté backend et frontend

