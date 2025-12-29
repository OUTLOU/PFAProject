# Guide de Résolution - Problème de Création d'Utilisateur

## 🔍 Diagnostic Étape par Étape

### Étape 1: Vérifier que le backend reçoit la requête

1. **Regardez les logs du backend** dans le terminal où vous avez lancé `./mvnw spring-boot:run`
2. Vous devriez voir :
   ```
   POST /api/users - Création d'un nouvel utilisateur: email@example.com
   ```
3. **Si vous ne voyez PAS cette ligne**, le problème vient du frontend (CORS, réseau, etc.)
4. **Si vous voyez cette ligne mais pas de réponse**, le problème vient du backend

### Étape 2: Vérifier la console du navigateur

1. Ouvrez les outils de développement (F12)
2. Allez dans l'onglet **Console**
3. Essayez de créer un utilisateur
4. Vous devriez voir :
   ```
   🚀 Requête HTTP: POST http://localhost:8080/api/users
   📦 Body: {email: "...", firstName: "...", ...}
   ```
5. **Si vous voyez ces logs**, la requête est envoyée
6. **Si vous voyez ensuite** :
   - `✅ Réponse reçue:` → La requête fonctionne !
   - `❌ Erreur HTTP interceptée:` → Regardez l'erreur

### Étape 3: Vérifier l'onglet Network

1. Ouvrez les outils de développement (F12)
2. Allez dans l'onglet **Network** (Réseau)
3. **Important**: Cochez "Preserve log" pour garder les requêtes
4. Essayez de créer un utilisateur
5. Cherchez la requête `POST /api/users`
6. Cliquez dessus et regardez :
   - **Status**: 
     - `201 Created` → ✅ Ça fonctionne !
     - `400 Bad Request` → Erreur de validation
     - `500 Internal Server Error` → Erreur serveur
     - `(pending)` ou `(failed)` → Problème de connexion
   - **Response**: Le message d'erreur du backend
   - **Headers**: Vérifiez les headers CORS

### Étape 4: Tester avec curl

Dans un terminal, testez directement :

```bash
curl -X POST http://localhost:8080/api/users \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:4200" \
  -d '{
    "email": "test'$(date +%s)'@example.com",
    "firstName": "Test",
    "lastName": "User",
    "phone": "0600000000",
    "role": "USER"
  }' -v
```

Si ça fonctionne avec curl mais pas avec Angular, le problème vient du frontend.

### Étape 5: Tester avec le fichier HTML

1. Ouvrez `test-api.html` dans votre navigateur
2. Cliquez sur "Test Create User"
3. Si ça fonctionne, le problème vient de la configuration Angular

## 🐛 Problèmes Courants et Solutions

### Problème: La requête reste "pending" dans Network
**Cause**: Le backend ne répond pas ou CORS bloque
**Solution**: 
- Vérifiez que le backend est bien démarré
- Vérifiez les logs du backend
- Vérifiez la configuration CORS

### Problème: Erreur CORS dans la console
**Cause**: Configuration CORS incorrecte
**Solution**: Vérifiez `CorsConfig.java` et assurez-vous que `http://localhost:4200` est autorisé

### Problème: "Network Error" ou status 0
**Cause**: Impossible de se connecter au serveur
**Solution**: 
- Vérifiez que le backend écoute sur le port 8080
- Vérifiez qu'il n'y a pas de firewall qui bloque
- Testez avec `curl` pour confirmer

### Problème: Le formulaire reste bloqué sur "Traitement..."
**Cause**: L'Observable ne se termine jamais
**Solution**: 
- Vérifiez les logs dans la console
- Le timeout de sécurité devrait réinitialiser après 20 secondes
- Regardez l'onglet Network pour voir l'état de la requête

## 📝 Checklist de Vérification

- [ ] Backend démarré et accessible sur http://localhost:8080
- [ ] Endpoint `/api/users/health` répond OK
- [ ] Frontend démarré sur http://localhost:4200
- [ ] Console du navigateur ouverte (F12)
- [ ] Onglet Network ouvert avec "Preserve log" coché
- [ ] Pas d'erreur CORS dans la console
- [ ] La requête POST apparaît dans Network
- [ ] Les logs du backend montrent la requête reçue

## 🔧 Commandes Utiles

### Redémarrer le backend
```bash
# Arrêter avec Ctrl+C puis
./mvnw spring-boot:run
```

### Vérifier que le port 8080 est utilisé
```bash
lsof -i :8080
```

### Tester l'API directement
```bash
curl http://localhost:8080/api/users/health
```

### Voir les logs en temps réel
Dans le terminal du backend, vous devriez voir tous les logs.

## 💡 Astuce

Si le problème persiste, **copiez-collez les messages d'erreur exacts** de :
1. La console du navigateur
2. Les logs du backend
3. L'onglet Network (status, response, headers)

Ces informations permettront d'identifier précisément le problème.

