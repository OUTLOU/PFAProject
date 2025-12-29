# 🧪 GUIDE DE TEST - PFAPROJECT

## ✅ ÉTAT ACTUEL

- **Backend** : http://localhost:8087 ✅
- **Frontend** : http://localhost:4200 ✅
- **Configuration API** : Tous les services pointent vers le port 8087 ✅

---

## 🚀 DÉMARRAGE DE L'APPLICATION

### 1. Backend (Port 8087)
Le backend devrait déjà être démarré depuis IntelliJ IDEA.
Si non, redémarrer l'application Spring Boot depuis IntelliJ.

### 2. Frontend (Port 4200)
Le frontend devrait déjà être démarré.
Si non :
```bash
cd /Users/mac/Documents/PFAPROJECT/frontend
npm start
```

---

## 🔐 COMPTES DE TEST

| Rôle | Email | Password |
|------|-------|----------|
| **Admin** | admin@admin.com | admin123 |
| **User** | user@user.com | user123 |

---

## 📋 TESTS À EFFECTUER

### 1. Test de Connexion
1. Ouvrir http://localhost:4200
2. Se connecter avec :
   - Email : `admin@admin.com`
   - Password : `admin123`
3. Vérifier que vous êtes redirigé vers le dashboard

### 2. Test du Dashboard
- Vérifier que les métriques s'affichent
- Vérifier que les graphiques se chargent
- Vérifier que les alertes sont visibles

### 3. Test des Microservices
- Aller dans "Microservices"
- Vérifier la liste des microservices
- Tester les actions (voir détails, restart, etc.)

### 4. Test de la Topologie
- Aller dans "Topologie"
- Vérifier que le graphique des dépendances s'affiche

### 5. Test des Logs
- Aller dans "Logs"
- Vérifier que les logs s'affichent
- Tester les filtres (service, niveau, date)

### 6. Test des Alertes IA
- Aller dans "IA & Analyse"
- Vérifier que les alertes s'affichent
- Tester la résolution d'alertes

### 7. Test de l'Orchestration
- Aller dans "Orchestration"
- Vérifier les règles d'orchestration
- Tester la création/modification de règles

### 8. Test de l'Administration (Admin uniquement)
- Se connecter en tant qu'admin
- Aller dans "Admin"
- Vérifier la gestion des utilisateurs
- Tester la création/modification d'utilisateurs

### 9. Test de la Configuration (Admin uniquement)
- Aller dans "Configuration"
- Vérifier les paramètres système

---

## 🔍 VÉRIFICATIONS IMPORTANTES

### Si les données ne s'affichent pas :
1. Vérifier que le backend est bien démarré
2. Vérifier dans les logs du backend que les tables sont créées
3. Vérifier que le DataInitializer s'est exécuté
4. Redémarrer le backend si nécessaire

### Si les erreurs CORS apparaissent :
- Vérifier que `spring.web.cors.allowed-origins=http://localhost:4200` est bien configuré

### Si l'authentification ne fonctionne pas :
- Vérifier que le token JWT est bien stocké dans localStorage
- Vérifier dans la console du navigateur les erreurs

---

## 🐛 DÉPANNAGE

### Problème : Tables non créées
**Solution :**
1. Arrêter le backend
2. Relancer depuis IntelliJ
3. Vérifier les logs pour voir si les tables sont créées

### Problème : Erreur 404 sur les API
**Solution :**
- Vérifier que le backend est sur le port 8087
- Vérifier que les URLs dans les services frontend pointent vers `http://localhost:8087`

### Problème : Frontend ne se connecte pas au backend
**Solution :**
- Vérifier que le backend est démarré : `curl http://localhost:8087/health`
- Vérifier les erreurs dans la console du navigateur (F12)
- Vérifier les logs du backend

---

## ✅ CHECKLIST DE VALIDATION

- [ ] Backend démarré sur le port 8087
- [ ] Frontend démarré sur le port 4200
- [ ] Connexion réussie avec admin@admin.com
- [ ] Dashboard affiche des données
- [ ] Microservices listés
- [ ] Topologie affichée
- [ ] Logs accessibles
- [ ] Alertes visibles
- [ ] Orchestration fonctionnelle
- [ ] Administration accessible (admin)

---

**Bon test ! 🎉**

