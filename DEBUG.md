# Guide de Débogage - Problème de Création d'Utilisateur

## 🔍 Vérifications à faire

### 1. Vérifier que le backend est démarré

```bash
# Dans le terminal, lancer le backend
./mvnw spring-boot:run
```

Vous devriez voir :
```
Started PfaprojectApplication in X.XXX seconds
```

### 2. Tester la connexion au backend

Ouvrez votre navigateur et allez sur :
```
http://localhost:8080/api/users/health
```

Vous devriez voir :
```json
{"status":"OK","message":"Backend is running"}
```

### 3. Vérifier la console du navigateur

1. Ouvrez les outils de développement (F12)
2. Allez dans l'onglet **Console**
3. Essayez de créer un utilisateur
4. Regardez les messages d'erreur

### 4. Vérifier l'onglet Network

1. Ouvrez les outils de développement (F12)
2. Allez dans l'onglet **Network** (Réseau)
3. Essayez de créer un utilisateur
4. Cherchez la requête `POST /api/users`
5. Cliquez dessus et regardez :
   - **Status** : devrait être 201 (Created) ou 400 (Bad Request)
   - **Response** : le message d'erreur du backend
   - **Headers** : vérifiez que CORS est configuré

### 5. Vérifier les logs du backend

Dans le terminal où le backend tourne, vous devriez voir :
```
POST /api/users - Création d'un nouvel utilisateur: email@example.com
```

Si vous voyez une erreur, notez le message.

## 🐛 Problèmes courants

### Problème : "Impossible de se connecter au serveur"
**Solution** : Le backend n'est pas démarré ou n'écoute pas sur le port 8080

### Problème : Erreur CORS
**Solution** : Vérifiez que `CorsConfig.java` est bien configuré

### Problème : "Email already exists"
**Solution** : L'email existe déjà dans la base de données. Utilisez un autre email.

### Problème : Timeout
**Solution** : Le backend met trop de temps à répondre. Vérifiez les logs du backend.

## 📝 Logs à vérifier

### Backend (Terminal)
```
POST /api/users - Création d'un nouvel utilisateur: ...
Utilisateur créé avec succès: ...
```

### Frontend (Console navigateur)
```
Soumission du formulaire: {...}
Envoi de la requête de création: {...}
Réponse du serveur: {...}
```

## 🔧 Commandes utiles

### Redémarrer le backend
```bash
# Arrêter avec Ctrl+C puis
./mvnw spring-boot:run
```

### Vérifier que le port 8080 est libre
```bash
lsof -i :8080
```

### Tester l'API avec curl
```bash
curl -X POST http://localhost:8080/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "firstName": "Test",
    "lastName": "User",
    "phone": "0600000000",
    "role": "USER"
  }'
```

## ✅ Checklist

- [ ] Backend démarré sur le port 8080
- [ ] Frontend démarré sur le port 4200
- [ ] Endpoint `/api/users/health` répond OK
- [ ] Pas d'erreur CORS dans la console
- [ ] Les logs du backend montrent la requête POST
- [ ] Le formulaire est valide (tous les champs requis remplis)

