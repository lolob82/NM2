# 🚀 Guide de Démarrage Rapide - NatureMama Heritage

## Checklist de Déploiement

### ✅ Étape 1: Vérifier l'Email dans SES (10 min)
1. Console AWS → SES (région us-east-1)
2. Verified identities → Create identity
3. Email: `contact@naturemamaheritage.fr`
4. Confirmer via l'email reçu
5. Demander "Production Access" (optionnel mais recommandé)

### ✅ Étape 2: Déployer CloudFormation (10 min)
1. Console AWS → CloudFormation (région us-east-1)
2. Create stack → Upload `cloudformation-template.yaml`
3. Stack name: `NatureMamaHeritage`
4. SenderEmail: `contact@naturemamaheritage.fr`
5. Cocher "I acknowledge IAM resources"
6. Submit et attendre "CREATE_COMPLETE"
7. **Copier l'URL API** dans l'onglet Outputs

### ✅ Étape 3: Configurer le Frontend (2 min)
1. Copier `.env.example` en `.env`
2. Remplir avec l'URL API:
   ```
   REACT_APP_API_URL=https://[votre-api-id].execute-api.us-east-1.amazonaws.com/prod/order
   REACT_APP_SENDER_EMAIL=contact@naturemamaheritage.fr
   ```

### ✅ Étape 4: Déployer sur Amplify (15 min)
1. Pousser le code sur GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin [votre-repo-github]
   git push -u origin main
   ```

2. Console AWS → Amplify
3. New app → GitHub → Sélectionner le repo
4. Advanced settings → Ajouter les variables d'environnement:
   - `REACT_APP_API_URL`: [votre URL API]
   - `REACT_APP_SENDER_EMAIL`: contact@naturemamaheritage.fr
5. Save and deploy

### ✅ Étape 5: Tester (5 min)
1. Ouvrir le site Amplify
2. Ajouter un produit au panier
3. Remplir le formulaire de commande
4. Confirmer et vérifier l'email
5. Vérifier dans DynamoDB (Console → DynamoDB → NatureMamaOrders)

---

## 🔑 Informations Importantes

### URLs à Noter:
- **Site Web**: `https://main.[app-id].amplifyapp.com`
- **API Gateway**: `https://[api-id].execute-api.us-east-1.amazonaws.com/prod/order`
- **Table DynamoDB**: `NatureMamaOrders`
- **Lambda Function**: `NatureMamaOrderProcessor`

### Fichiers Clés:
- `cloudformation-template.yaml` - Infrastructure AWS
- `.env` - Configuration frontend (NE PAS COMMITER!)
- `Deployment_guide.md` - Guide détaillé
- `Architecture_diagram.md` - Diagramme d'architecture

---

## 🐛 Problèmes Courants

### Email ne part pas?
→ Vérifiez que l'email est vérifié dans SES (région us-east-1)

### Erreur lors de la commande?
→ Vérifiez l'URL API dans `.env` et les variables Amplify

### Panier vide après refresh?
→ Normal, le panier utilise localStorage (pas de backend)

### Commande non visible dans DynamoDB?
→ Vérifiez les logs Lambda: Console → Lambda → NatureMamaOrderProcessor → Monitor → CloudWatch logs

---

## 📞 Support

- **Documentation complète**: `Deployment_guide.md`
- **Architecture**: `Architecture_diagram.md`
- **Logs Lambda**: CloudWatch Logs
- **Support AWS**: https://console.aws.amazon.com/support/

---

## 💰 Coûts Estimés

- **Trafic faible** (< 100 commandes/mois): ~5€/mois
- **Trafic moyen** (100-1000 commandes/mois): ~10€/mois
- **Trafic élevé** (> 1000 commandes/mois): ~20-50€/mois

La plupart des services sont dans le Free Tier AWS la première année!

---

Bon déploiement! 🌿
