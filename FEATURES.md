# Fonctionnalités Utilisateur et Administrateur

## 📋 Table des matières

1. [Fonctionnalités Utilisateur](#51-fonctionnalités-utilisateur)
2. [Fonctionnalités Administrateur](#52-fonctionnalités-administrateur)

---

## 5.1. Fonctionnalités Utilisateur

### 🔐 Authentification
- **Connexion** : Les utilisateurs peuvent se connecter avec leur email et mot de passe
- **Déconnexion** : Bouton de déconnexion disponible dans la navigation
- **Session persistante** : Le token JWT est stocké dans le localStorage

### 👤 Profil Utilisateur
- **Voir son profil** : Affichage des informations personnelles
  - Nom et prénom
  - Email (non modifiable)
  - Téléphone
  - Rôle
  - Date de création du compte
- **Modifier son profil** : Formulaire pour mettre à jour :
  - Prénom
  - Nom
  - Téléphone
  - (L'email et le rôle ne sont pas modifiables par l'utilisateur)

### 🏠 Dashboard Utilisateur
- **Vue d'ensemble** : Tableau de bord personnel avec :
  - Informations du compte
  - Avatar avec initiales
  - Badge de rôle
  - Détails complets
- **Liste des utilisateurs** : Vue de tous les utilisateurs (lecture seule)
  - Affichage en cartes
  - Informations publiques uniquement

### 📍 Routes Utilisateur
- `/user` - Dashboard utilisateur (authentifié)
- `/user/profile` - Profil et modification (authentifié)
- `/users` - Liste des utilisateurs (authentifié)

### 🔒 Permissions Utilisateur
- Peut voir tous les utilisateurs
- Peut modifier uniquement son propre profil
- Ne peut pas créer, modifier ou supprimer d'autres utilisateurs
- Ne peut pas accéder aux fonctionnalités admin

---

## 5.2. Fonctionnalités Administrateur

### 🔐 Authentification Admin
- **Connexion admin** : Même système d'authentification avec rôle ADMIN
- **Redirection automatique** : Après connexion, redirection vers `/admin`

### 👑 Dashboard Administrateur
- **Statistiques en temps réel** :
  - Total d'utilisateurs
  - Nombre d'administrateurs
  - Nombre d'utilisateurs normaux
- **Vue d'ensemble** : Interface dédiée avec cartes de statistiques

### 👥 Gestion Complète des Utilisateurs
- **Créer un utilisateur** : Formulaire complet avec tous les champs
- **Voir tous les utilisateurs** : Liste complète avec toutes les informations
- **Modifier un utilisateur** : Modification de tous les champs (y compris le rôle)
- **Supprimer un utilisateur** : Suppression avec confirmation
- **Recherche et filtres** : (À implémenter si nécessaire)

### 📊 Fonctionnalités Avancées
- **Statistiques détaillées** : Endpoint `/api/admin/stats`
- **Gestion des rôles** : Possibilité de changer le rôle d'un utilisateur
- **Actions en masse** : (À implémenter si nécessaire)

### 📍 Routes Administrateur
- `/admin` - Dashboard administrateur (ADMIN uniquement)
- `/admin/users/new` - Créer un utilisateur (ADMIN)
- `/admin/users/:id/edit` - Modifier un utilisateur (ADMIN)

### 🔒 Permissions Administrateur
- Accès complet à toutes les fonctionnalités
- Peut créer, modifier et supprimer tous les utilisateurs
- Peut changer les rôles
- Accès aux statistiques et rapports
- Peut accéder à toutes les routes utilisateur également

---

## 🎯 Différences Clés

| Fonctionnalité | Utilisateur | Administrateur |
|---------------|-------------|----------------|
| Voir son profil | ✅ | ✅ |
| Modifier son profil | ✅ (limité) | ✅ (complet) |
| Voir tous les utilisateurs | ✅ (lecture seule) | ✅ (avec actions) |
| Créer un utilisateur | ❌ | ✅ |
| Modifier un utilisateur | ❌ | ✅ |
| Supprimer un utilisateur | ❌ | ✅ |
| Changer le rôle | ❌ | ✅ |
| Voir les statistiques | ❌ | ✅ |
| Dashboard dédié | ✅ (`/user`) | ✅ (`/admin`) |

---

## 🚀 Utilisation

### Pour un Utilisateur
1. Se connecter avec `user@user.com` / `user123`
2. Accéder au dashboard utilisateur (`/user`)
3. Voir et modifier son profil (`/user/profile`)
4. Consulter la liste des utilisateurs (`/users`)

### Pour un Administrateur
1. Se connecter avec `admin@admin.com` / `admin123`
2. Accéder au dashboard admin (`/admin`)
3. Gérer tous les utilisateurs
4. Consulter les statistiques
5. Créer, modifier, supprimer des utilisateurs

---

## 🔧 Endpoints API

### Utilisateur (`/api/user`)
- `GET /api/user/profile` - Récupérer son profil
- `PUT /api/user/profile` - Modifier son profil
- `GET /api/user/users` - Liste des utilisateurs (publique)

### Administrateur (`/api/admin`)
- `GET /api/admin/users` - Liste tous les utilisateurs
- `GET /api/admin/users/{id}` - Détails d'un utilisateur
- `POST /api/admin/users` - Créer un utilisateur
- `PUT /api/admin/users/{id}` - Modifier un utilisateur
- `DELETE /api/admin/users/{id}` - Supprimer un utilisateur
- `GET /api/admin/stats` - Statistiques

---

## 📝 Notes Techniques

- **Sécurité** : Toutes les routes sont protégées par Spring Security
- **JWT** : Authentification basée sur les tokens JWT
- **Guards Angular** : Protection des routes frontend avec `authGuard` et `adminGuard`
- **Intercepteur HTTP** : Ajout automatique du token JWT aux requêtes
- **CORS** : Configuré pour accepter tous les ports localhost

