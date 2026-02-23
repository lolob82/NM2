# Architecture Diagram - NatureMama Heritage

## 📐 Diagramme d'Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                          UTILISATEUR / CLIENT                            │
│                         (Navigateur Web)                                 │
└────────────────────────────────┬────────────────────────────────────────┘
                                 │
                                 │ HTTPS
                                 ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         AWS AMPLIFY HOSTING                              │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │  Application React (Frontend)                                     │  │
│  │  • Page d'accueil                                                 │  │
│  │  • Catalogue produits                                             │  │
│  │  • Panier (localStorage)                                          │  │
│  │  • Formulaire de commande                                         │  │
│  │  • Validation des données                                         │  │
│  └───────────────────────────────────────────────────────────────────┘  │
│                                                                           │
│  Features:                                                                │
│  • CDN CloudFront intégré                                                │
│  • SSL/TLS automatique                                                   │
│  • Déploiement continu depuis GitHub                                     │
└────────────────────────────────┬─────────────────────────────────────────┘
                                 │
                                 │ HTTPS POST
                                 │ (Données commande JSON)
                                 ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                      AWS API GATEWAY (REST API)                          │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │  Endpoint: /prod/order                                            │  │
│  │  • Méthode POST: Créer une commande                               │  │
│  │  • Méthode OPTIONS: CORS                                          │  │
│  │  • Validation des requêtes                                        │  │
│  │  • Throttling et rate limiting                                    │  │
│  └───────────────────────────────────────────────────────────────────┘  │
│                                                                           │
│  URL: https://[api-id].execute-api.us-east-1.amazonaws.com/prod/order   │
└────────────────────────────────┬─────────────────────────────────────────┘
                                 │
                                 │ Invocation
                                 ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                      AWS LAMBDA FUNCTION                                 │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │  NatureMamaOrderProcessor (Node.js 20.x)                          │  │
│  │                                                                    │  │
│  │  Traitement:                                                       │  │
│  │  1. Réception des données de commande                             │  │
│  │  2. Génération du numéro de commande unique                       │  │
│  │  3. Validation des données                                        │  │
│  │  4. Sauvegarde dans DynamoDB                                      │  │
│  │  5. Génération de l'email HTML                                    │  │
│  │  6. Envoi via Amazon SES                                          │  │
│  │  7. Retour de la confirmation                                     │  │
│  └───────────────────────────────────────────────────────────────────┘  │
│                                                                           │
│  Configuration:                                                           │
│  • Runtime: Node.js 20.x                                                 │
│  • Timeout: 30 secondes                                                  │
│  • Memory: 256 MB                                                        │
│  • Variables d'environnement:                                            │
│    - ORDERS_TABLE_NAME                                                   │
│    - SENDER_EMAIL                                                        │
└──────────────┬────────────────────────────────────┬─────────────────────┘
               │                                    │
               │ PutItem                            │ SendEmail
               ▼                                    ▼
┌──────────────────────────────┐    ┌──────────────────────────────────┐
│     AMAZON DYNAMODB          │    │      AMAZON SES                  │
│  ┌────────────────────────┐  │    │  ┌────────────────────────────┐  │
│  │  Table: NatureMamaOrders│  │    │  │  Email de Confirmation     │  │
│  │                         │  │    │  │                            │  │
│  │  Clé: orderId (String)  │  │    │  │  From: contact@...         │  │
│  │                         │  │    │  │  To: client@...            │  │
│  │  Attributs:             │  │    │  │                            │  │
│  │  • customerName         │  │    │  │  Design HTML:              │  │
│  │  • customerEmail        │  │    │  │  • Header avec logo        │  │
│  │  • customerPhone        │  │    │  │  • Détails commande        │  │
│  │  • shippingAddress      │  │    │  │  • Tableau produits        │  │
│  │  • items[]              │  │    │  │  • Adresse livraison       │  │
│  │  • total                │  │    │  │  • Footer                  │  │
│  │  • orderDate            │  │    │  └────────────────────────────┘  │
│  │  • status               │  │    │                                  │
│  └────────────────────────┘  │    │  Configuration:                  │
│                               │    │  • Région: us-east-1            │
│  Mode: Pay-per-request        │    │  • Email vérifié requis         │
│  Backup: Point-in-time        │    │  • Production access requis     │
└──────────────────────────────┘    └──────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────────────┐
│                          AWS IAM ROLES                                   │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │  NatureMamaLambdaRole                                             │  │
│  │                                                                    │  │
│  │  Permissions:                                                      │  │
│  │  • Lambda Basic Execution (CloudWatch Logs)                       │  │
│  │  • DynamoDB: PutItem, GetItem, Query, Scan                        │  │
│  │  • SES: SendEmail, SendRawEmail                                   │  │
│  └───────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Flux de Données - Processus de Commande

### 1. Ajout au Panier
```
Utilisateur → Clique "Ajouter au panier"
           → React Context met à jour le state
           → Sauvegarde dans localStorage
           → Badge panier mis à jour
```

### 2. Validation du Formulaire
```
Utilisateur → Remplit le formulaire
           → Validation côté client:
              • Format email (regex)
              • Format téléphone (regex)
              • Code postal (5 chiffres)
              • Champs requis
           → Affichage des erreurs si invalide
```

### 3. Soumission de la Commande
```
Utilisateur → Clique "Confirmer la Commande"
           → Frontend envoie POST à API Gateway
           → API Gateway invoque Lambda
           → Lambda traite la commande:
              1. Génère orderId unique
              2. Sauvegarde dans DynamoDB
              3. Génère email HTML
              4. Envoie via SES
              5. Retourne succès
           → Frontend affiche confirmation
           → Panier vidé
```

### 4. Réception de l'Email
```
Lambda → Envoie email via SES
      → SES délivre à l'email client
      → Client reçoit confirmation avec:
         • Numéro de commande
         • Détails produits
         • Adresse de livraison
         • Total
```

---

## 🔐 Sécurité

### Couches de Sécurité:

1. **Frontend (Amplify)**
   - HTTPS obligatoire
   - CDN CloudFront
   - Protection DDoS

2. **API Gateway**
   - CORS configuré
   - Rate limiting
   - Throttling
   - Validation des requêtes

3. **Lambda**
   - Exécution isolée
   - Timeout configuré
   - Logs CloudWatch
   - IAM Role avec permissions minimales

4. **DynamoDB**
   - Encryption at rest
   - Backup automatique
   - Point-in-time recovery

5. **SES**
   - Email vérifié requis
   - Protection anti-spam
   - DKIM/SPF configurables

---

## 📊 Monitoring et Logs

### CloudWatch Logs:
```
Lambda Function
  └─ /aws/lambda/NatureMamaOrderProcessor
     ├─ Requêtes reçues
     ├─ Commandes traitées
     ├─ Emails envoyés
     └─ Erreurs

API Gateway
  └─ Logs d'accès
     ├─ Requêtes HTTP
     ├─ Latence
     └─ Erreurs 4xx/5xx
```

### Métriques CloudWatch:
- Invocations Lambda
- Durée d'exécution
- Erreurs
- Throttles
- Requêtes API Gateway
- Items DynamoDB

---

## 💰 Modèle de Coûts

### Calcul pour 1000 commandes/mois:

| Service | Usage | Coût |
|---------|-------|------|
| Amplify | Hébergement + Build | ~5€ |
| Lambda | 1000 invocations | Gratuit (Free Tier) |
| API Gateway | 1000 requêtes | Gratuit (Free Tier) |
| DynamoDB | 1000 writes + storage | Gratuit (Free Tier) |
| SES | 1000 emails | 0,10€ |
| **Total** | | **~5,10€/mois** |

### Scalabilité:
- Lambda: Jusqu'à 1000 exécutions concurrentes
- DynamoDB: Auto-scaling avec Pay-per-request
- API Gateway: Millions de requêtes/seconde
- SES: 62 000 emails/jour (avec production access)

---

## 🚀 Déploiement

### Infrastructure as Code:
```
CloudFormation Template
  ├─ DynamoDB Table
  ├─ Lambda Function
  ├─ IAM Role
  ├─ API Gateway
  │  ├─ REST API
  │  ├─ Resource /order
  │  ├─ Method POST
  │  ├─ Method OPTIONS (CORS)
  │  └─ Deployment (prod stage)
  └─ Lambda Permission
```

### Déploiement Frontend:
```
GitHub Repository
  └─ Push to main branch
     └─ AWS Amplify
        ├─ Build (npm ci, npm run build)
        ├─ Deploy to CloudFront
        └─ URL: https://[app-id].amplifyapp.com
```

---

## 🔄 Cycle de Vie d'une Commande

```
┌─────────────┐
│   PENDING   │ ← Commande créée
└──────┬──────┘
       │
       │ (Traitement manuel)
       ▼
┌─────────────┐
│ PROCESSING  │ ← Préparation en cours
└──────┬──────┘
       │
       │ (Expédition)
       ▼
┌─────────────┐
│   SHIPPED   │ ← Envoyée au client
└──────┬──────┘
       │
       │ (Livraison)
       ▼
┌─────────────┐
│ DELIVERED   │ ← Reçue par le client
└─────────────┘
```

---

## 📝 Format des Données

### Requête POST /order:
```json
{
  "customer": {
    "fullName": "Jean Dupont",
    "email": "jean.dupont@example.com",
    "phone": "0612345678",
    "street": "123 Rue de la Paix",
    "postalCode": "75001",
    "city": "Paris"
  },
  "items": [
    {
      "id": 1,
      "name": "Vitalité Boost",
      "category": "Ligne Vitalité",
      "price": 29.99,
      "quantity": 2,
      "icon": "⚡"
    }
  ],
  "total": 59.98,
  "orderDate": "2024-01-15T10:30:00Z"
}
```

### Réponse Lambda:
```json
{
  "success": true,
  "orderId": "NMH-1705315800000-1234",
  "message": "Commande enregistrée avec succès"
}
```

### Item DynamoDB:
```json
{
  "orderId": "NMH-1705315800000-1234",
  "customerName": "Jean Dupont",
  "customerEmail": "jean.dupont@example.com",
  "customerPhone": "0612345678",
  "shippingAddress": {
    "street": "123 Rue de la Paix",
    "postalCode": "75001",
    "city": "Paris"
  },
  "items": [...],
  "total": 59.98,
  "orderDate": "2024-01-15T10:30:00Z",
  "status": "pending"
}
```

---

Cette architecture est conçue pour être:
- ✅ **Scalable**: Gère automatiquement la charge
- ✅ **Sécurisée**: Multiples couches de sécurité
- ✅ **Économique**: Pay-per-use, pas de coûts fixes
- ✅ **Fiable**: Services managés AWS avec SLA
- ✅ **Maintenable**: Infrastructure as Code
