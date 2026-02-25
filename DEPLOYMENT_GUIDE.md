# Guide de Déploiement Complet - NatureMama Heritage

Ce guide vous accompagne pas à pas pour déployer votre site e-commerce avec toutes les fonctionnalités de commande.

## 📋 Vue d'Ensemble

Votre site utilise:
- **Frontend**: React hébergé sur AWS Amplify
- **Backend**: Lambda + API Gateway pour traiter les commandes
- **Base de données**: DynamoDB pour stocker les commandes
- **Emails**: Amazon SES pour envoyer les confirmations

---

## 🚀 Étape 1: Vérifier votre Email dans Amazon SES

Amazon SES nécessite que vous vérifiiez votre adresse email avant d'envoyer des emails.

### Actions à effectuer:

1. **Connectez-vous à la Console AWS**
   - Allez sur https://console.aws.amazon.com/
   - Assurez-vous d'être dans la région **us-east-1** (N. Virginia)

2. **Ouvrez Amazon SES**
   - Dans la barre de recherche, tapez "SES"
   - Cliquez sur "Amazon Simple Email Service"

3. **Vérifiez votre adresse email**
   - Dans le menu de gauche, cliquez sur "Verified identities"
   - Cliquez sur "Create identity"
   - Sélectionnez "Email address"
   - Entrez: `contact@naturemamaheritage.fr` (ou votre email)
   - Cliquez sur "Create identity"

4. **Confirmez votre email**
   - Vous recevrez un email de vérification d'AWS
   - Cliquez sur le lien dans l'email pour confirmer
   - Attendez que le statut passe à "Verified" (peut prendre quelques minutes)

5. **Sortir du Sandbox (Important!)**
   - Par défaut, SES est en mode "Sandbox" et ne peut envoyer qu'aux emails vérifiés
   - Pour envoyer à n'importe quel client:
     - Cliquez sur "Account dashboard" dans le menu SES
     - Cliquez sur "Request production access"
     - Remplissez le formulaire (généralement approuvé en 24h)

> **Note**: En attendant l'approbation, vous pouvez tester en vérifiant aussi l'email de test du client.

---

## 🏗️ Étape 2: Déployer l'Infrastructure AWS (CloudFormation)

### Actions à effectuer:

1. **Ouvrez CloudFormation**
   - Dans la console AWS, cherchez "CloudFormation"
   - Assurez-vous d'être dans **us-east-1**

2. **Créez une nouvelle Stack**
   - Cliquez sur "Create stack" → "With new resources"

3. **Uploadez le template**
   - Sélectionnez "Upload a template file"
   - Cliquez sur "Choose file"
   - Sélectionnez le fichier `cloudformation-template.yaml` de votre projet
   - Cliquez sur "Next"

4. **Configurez la Stack**
   - **Stack name**: `NatureMamaHeritage`
   - **SenderEmail**: Entrez l'email que vous avez vérifié (ex: `contact@naturemamaheritage.fr`)
   - Cliquez sur "Next"

5. **Options de Stack** (page suivante)
   - Laissez tout par défaut
   - Cliquez sur "Next"

6. **Revue et Création**
   - Cochez la case: "I acknowledge that AWS CloudFormation might create IAM resources"
   - Cliquez sur "Submit"

7. **Attendez la création** (5-10 minutes)
   - Le statut passera de "CREATE_IN_PROGRESS" à "CREATE_COMPLETE"
   - Si erreur, vérifiez les "Events" pour voir le problème

8. **Récupérez les URLs des APIs**
   - Une fois terminé, cliquez sur l'onglet "Outputs"
   - Copiez les valeurs suivantes:
     - **APIEndpoint**: `https://abc123xyz.execute-api.us-east-1.amazonaws.com/prod/order`
     - **ChatbotAPIEndpoint**: `https://abc123xyz.execute-api.us-east-1.amazonaws.com/prod/chatbot`
   - **GARDEZ CES URLS**, vous en aurez besoin!

---

## ⚙️ Étape 3: Configurer le Frontend

### Actions à effectuer:

1. **Créez le fichier .env**
   - Dans le dossier `naturemama-heritage/`, copiez `.env.example` en `.env`
   - Ou créez un nouveau fichier nommé `.env`

2. **Remplissez le fichier .env**
   ```
   REACT_APP_API_URL=https://VOTRE_URL_API_COMMANDES_ICI/prod/order
   REACT_APP_CHATBOT_API_URL=https://VOTRE_URL_API_CHATBOT_ICI/prod/chatbot
   REACT_APP_SENDER_EMAIL=contact@naturemamaheritage.fr
   ```
   
   Remplacez:
   - `VOTRE_URL_API_COMMANDES_ICI` par l'URL **APIEndpoint** copiée à l'étape 2.8
   - `VOTRE_URL_API_CHATBOT_ICI` par l'URL **ChatbotAPIEndpoint** copiée à l'étape 2.8

3. **Exemple de .env complété**:
   ```
   REACT_APP_API_URL=https://abc123xyz.execute-api.us-east-1.amazonaws.com/prod/order
   REACT_APP_CHATBOT_API_URL=https://abc123xyz.execute-api.us-east-1.amazonaws.com/prod/chatbot
   REACT_APP_SENDER_EMAIL=contact@naturemamaheritage.fr
   ```

---

## 🌐 Étape 4: Déployer le Site sur AWS Amplify

### Actions à effectuer:

1. **Préparez Git**
   ```bash
   cd naturemama-heritage
   git init
   git add .
   git commit -m "Initial commit - NatureMama Heritage"
   ```

2. **Créez un repository GitHub**
   - Allez sur https://github.com/new
   - Nom: `naturemama-heritage`
   - Créez le repository (public ou privé)

3. **Poussez votre code**
   ```bash
   git remote add origin https://github.com/VOTRE_USERNAME/naturemama-heritage.git
   git branch -M main
   git push -u origin main
   ```

4. **Ouvrez AWS Amplify**
   - Dans la console AWS, cherchez "Amplify"
   - Cliquez sur "Get Started" sous "Amplify Hosting"

5. **Connectez GitHub**
   - Sélectionnez "GitHub"
   - Cliquez sur "Continue"
   - Autorisez AWS Amplify
   - Sélectionnez votre repository `naturemama-heritage`
   - Sélectionnez la branche `main`
   - Cliquez sur "Next"

6. **Configurez le Build**
   - App name: `naturemama-heritage`
   - Amplify détectera automatiquement `amplify.yml`
   - **Important**: Ajoutez les variables d'environnement:
     - Cliquez sur "Advanced settings"
     - Ajoutez les 3 variables:
       - Key: `REACT_APP_API_URL`, Value: (votre URL API commandes)
       - Key: `REACT_APP_CHATBOT_API_URL`, Value: (votre URL API chatbot)
       - Key: `REACT_APP_SENDER_EMAIL`, Value: `contact@naturemamaheritage.fr`
   - Cliquez sur "Next"

7. **Déployez**
   - Vérifiez tout
   - Cliquez sur "Save and deploy"
   - Attendez 5-10 minutes

8. **Accédez à votre site**
   - Une fois terminé, vous aurez une URL comme: `https://main.d1234abcd.amplifyapp.com`
   - Cliquez dessus pour voir votre site en ligne!

---

## ✅ Étape 5: Tester le Système de Commande

### Actions à effectuer:

1. **Testez l'ajout au panier**
   - Allez sur votre site
   - Naviguez vers "Nos Produits"
   - Cliquez sur "Ajouter au panier" pour un produit
   - Vérifiez que le compteur du panier s'incrémente

2. **Testez le formulaire de commande**
   - Cliquez sur "Panier" dans le menu
   - Vérifiez que vos produits sont affichés
   - Cliquez sur "Procéder au paiement"
   - Remplissez le formulaire avec des données de test:
     - Nom: Test Client
     - Email: VOTRE_EMAIL (pour recevoir la confirmation)
     - Téléphone: 0612345678
     - Adresse: 123 Rue Test
     - Code postal: 75001
     - Ville: Paris

3. **Validez la commande**
   - Cliquez sur "Confirmer la Commande"
   - Vous devriez voir une alerte avec le numéro de commande
   - Vérifiez votre boîte email pour la confirmation

4. **Vérifiez dans DynamoDB**
   - Allez dans la console AWS → DynamoDB
   - Cliquez sur "Tables" → "NatureMamaOrders"
   - Cliquez sur "Explore table items"
   - Vous devriez voir votre commande!

---

## 🤖 Étape 6: Tester le Chatbot avec Amazon Bedrock Nova Premier

### Actions à effectuer:

1. **Activez Amazon Bedrock Nova Premier**
   - Dans la console AWS, cherchez "Bedrock"
   - Assurez-vous d'être dans **us-east-1**
   - Dans le menu de gauche, cliquez sur "Model access"
   - Cliquez sur "Manage model access" (en haut à droite)
   - Cochez la case pour **Amazon Nova Premier**
   - Cliquez sur "Request model access"
   - Attendez l'approbation (généralement instantanée)
   - Le statut doit passer à "Access granted"

2. **Testez le chatbot sur votre site**
   - Allez sur votre site web
   - Vous verrez un bouton flottant 💬 en bas à droite
   - Cliquez dessus pour ouvrir le chatbot

3. **Posez des questions de test**
   - "Quels sont vos produits ?"
   - "Comment passer commande ?"
   - "Vos produits sont-ils bio ?"
   - "Quels sont les délais de livraison ?"
   - "Quel produit recommandez-vous pour le stress ?"

4. **Vérifiez les réponses**
   - Le chatbot doit répondre en français
   - Les réponses doivent être basées sur les données du site
   - Le chatbot doit mentionner les produits, prix, et engagements corrects
   - Si une information n'est pas disponible, il doit proposer de contacter le service client

5. **Vérifiez les logs (si problème)**
   - Console AWS → Lambda → NatureMamaChatbotProcessor
   - Onglet "Monitor" → "View CloudWatch logs"
   - Vérifiez les erreurs éventuelles

> **Note**: Le chatbot utilise Amazon Bedrock Nova Premier pour générer des réponses intelligentes basées sur une base de connaissances complète incluant tous les produits, l'histoire de l'entreprise, les engagements, et les informations pratiques.

---

## 🔍 Étape 7: Consulter les Commandes

### Via la Console DynamoDB:

1. **Ouvrez DynamoDB**
   - Console AWS → DynamoDB
   - Cliquez sur "Tables"
   - Cliquez sur "NatureMamaOrders"

2. **Explorez les données**
   - Cliquez sur "Explore table items"
   - Vous verrez toutes les commandes avec:
     - orderId (numéro de commande)
     - customerName
     - customerEmail
     - items (produits commandés)
     - total
     - orderDate
     - status

3. **Filtrer les commandes**
   - Utilisez les filtres pour chercher par date, client, etc.

### Via AWS CLI (optionnel):

```bash
aws dynamodb scan --table-name NatureMamaOrders --region us-east-1
```

---

## 🐛 Dépannage

### Problème: L'email de confirmation n'arrive pas

**Solutions**:
1. Vérifiez que l'email est vérifié dans SES
2. Vérifiez vos spams
3. Si en Sandbox, vérifiez aussi l'email du destinataire dans SES
4. Consultez les logs Lambda:
   - Console AWS → Lambda → NatureMamaOrderProcessor
   - Onglet "Monitor" → "View CloudWatch logs"

### Problème: Erreur lors de la commande

**Solutions**:
1. Vérifiez que l'URL API dans `.env` est correcte
2. Vérifiez les logs Lambda (voir ci-dessus)
3. Vérifiez que la Stack CloudFormation est bien "CREATE_COMPLETE"
4. Testez l'API directement avec curl:
   ```bash
   curl -X POST https://VOTRE_API_URL/prod/order \
     -H "Content-Type: application/json" \
     -d '{"customer":{"fullName":"Test","email":"test@test.com","phone":"0612345678","street":"123 Rue Test","postalCode":"75001","city":"Paris"},"items":[{"id":1,"name":"Test","price":29.99,"quantity":1}],"total":29.99,"orderDate":"2024-01-01T00:00:00Z"}'
   ```

### Problème: Le panier ne se sauvegarde pas

**Solutions**:
1. Vérifiez que localStorage est activé dans votre navigateur
2. Videz le cache du navigateur
3. Testez en navigation privée

### Problème: Le chatbot ne répond pas

**Solutions**:
1. Vérifiez que l'URL du chatbot dans `.env` est correcte
2. Vérifiez que Nova Premier est activé dans Bedrock:
   - Console AWS → Bedrock → Model access
   - Le statut doit être "Access granted"
3. Consultez les logs Lambda du chatbot:
   - Console AWS → Lambda → NatureMamaChatbotProcessor
   - Onglet "Monitor" → "View CloudWatch logs"
4. Vérifiez les permissions IAM:
   - Le rôle `NatureMamaChatbotLambdaRole` doit avoir accès à Bedrock
5. Testez l'API du chatbot directement:
   ```bash
   curl -X POST https://VOTRE_CHATBOT_API_URL/prod/chatbot \
     -H "Content-Type: application/json" \
     -d '{"message":"Bonjour","conversationHistory":[]}'
   ```

### Problème: Le chatbot donne des réponses incorrectes

**Solutions**:
1. Le chatbot utilise uniquement les données de la base de connaissances intégrée
2. Si vous modifiez les produits ou informations, mettez à jour la base de connaissances dans `lambda/chatbotProcessor.js`
3. Redéployez la stack CloudFormation après modification

### Problème: Erreur "Model access denied" pour Nova Premier

**Solutions**:
1. Vérifiez que vous êtes dans la région **us-east-1**
2. Activez l'accès au modèle Nova Premier dans Bedrock (voir Étape 6.1)
3. Attendez quelques minutes après l'activation
4. Vérifiez que le rôle IAM a la permission `bedrock:InvokeModel`

---

## 📊 Coûts Estimés

Avec un trafic modéré (100 commandes/mois + 500 conversations chatbot/mois):

- **AWS Amplify**: ~5€/mois (inclus dans le free tier la première année)
- **Lambda**: Gratuit (1M requêtes/mois incluses)
- **DynamoDB**: Gratuit (25 GB inclus)
- **API Gateway**: Gratuit (1M requêtes/mois incluses)
- **SES**: 0,10€ pour 1000 emails
- **Amazon Bedrock Nova Premier**: ~0,80€ pour 1000 requêtes (input + output tokens)
  - Environ 0,40€/mois pour 500 conversations

**Total estimé**: 5-15€/mois

---

## 🔐 Sécurité

### Recommandations:

1. **Activez HTTPS** (automatique avec Amplify)
2. **Limitez les accès IAM** aux ressources nécessaires
3. **Activez CloudWatch** pour surveiller les logs
4. **Configurez des alertes** pour les erreurs Lambda
5. **Sauvegardez DynamoDB** régulièrement (Point-in-time recovery)

---

## 📞 Support

Si vous rencontrez des problèmes:

1. Consultez les logs CloudWatch
2. Vérifiez la documentation AWS:
   - SES: https://docs.aws.amazon.com/ses/
   - Lambda: https://docs.aws.amazon.com/lambda/
   - DynamoDB: https://docs.aws.amazon.com/dynamodb/
3. Contactez le support AWS si nécessaire

---

## 🎉 Félicitations!

Votre site e-commerce NatureMama Heritage est maintenant en ligne avec:
- ✅ Panier fonctionnel
- ✅ Formulaire de commande validé
- ✅ Emails de confirmation automatiques
- ✅ Stockage des commandes dans DynamoDB
- ✅ Chatbot intelligent avec Amazon Bedrock Nova Premier
- ✅ Assistant virtuel 24/7 pour répondre aux questions clients
- ✅ Infrastructure scalable et sécurisée

Le chatbot peut répondre aux questions sur:
- Les produits et leurs bienfaits
- Les prix et disponibilités
- L'histoire et les valeurs de l'entreprise
- Les engagements qualité et bio
- Les informations de livraison
- Les conseils d'utilisation

Bon succès avec votre boutique! 🌿
