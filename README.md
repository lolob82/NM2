# NatureMama Heritage - Site E-Commerce

Site e-commerce moderne et élégant pour NatureMama Heritage, spécialisé dans les compléments alimentaires naturels.

**La force de la nature pour votre bien-être**  
Fusion de la sagesse ancestrale des plantes avec la science moderne. Pour tous.

## 🌿 Caractéristiques

- **Notre Histoire**: Présentation de l'entreprise, philosophie et processus unique
- **Nos Produits**: Catalogue de compléments alimentaires naturels (4 gammes)
  - Ligne Vitalité
  - Ligne Sérénité
  - Ligne Immunité
  - Ligne Enfants
- **Nos Engagements**: Valeurs, mission et engagement environnemental
- **Panier**: Système de panier d'achat fonctionnel

## 🎨 Design

- Palette de couleurs: Vert sauge (#7a9b76), Brun terre (#8b7355), Blanc naturel
- Design épuré et élégant évoquant pureté et authenticité
- Responsive (mobile, tablette, desktop)
- Interface en français

## 🚀 Développement Local

1. **Installer les dépendances**:
```bash
cd naturemama-heritage
npm install
```

2. **Lancer le serveur de développement**:
```bash
npm start
```

Le site s'ouvrira sur [http://localhost:3000](http://localhost:3000)

## 📦 Déploiement sur AWS Amplify

### Prérequis
- Compte AWS
- Repository GitHub (recommandé)
- AWS CLI installé (optionnel)

### Étapes de Déploiement

#### Option 1: Via AWS Amplify Console (Recommandé)

1. **Pousser vers GitHub**:
```bash
git init
git add .
git commit -m "Initial commit - NatureMama Heritage"
git branch -M main
git remote add origin <votre-url-github>
git push -u origin main
```

2. **Connecter à AWS Amplify**:
   - Aller sur [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
   - Cliquer "New app" → "Host web app"
   - Sélectionner GitHub et autoriser
   - Choisir votre repository et branche
   - Amplify détectera automatiquement `amplify.yml`
   - Cliquer "Save and deploy"

3. **Votre site sera en ligne** à: `https://main.xxxxxx.amplifyapp.com`

#### Option 2: Via Amplify CLI

1. **Installer Amplify CLI**:
```bash
npm install -g @aws-amplify/cli
```

2. **Configurer Amplify**:
```bash
amplify configure
```

3. **Initialiser Amplify**:
```bash
amplify init
```

4. **Ajouter l'hébergement**:
```bash
amplify add hosting
```

5. **Publier**:
```bash
amplify publish
```

## 📁 Structure du Projet

```
naturemama-heritage/
├── public/
├── src/
│   ├── pages/
│   │   ├── Home.js              # Page d'accueil
│   │   ├── NotreHistoire.js     # Notre histoire
│   │   ├── NosProduits.js       # Catalogue produits
│   │   ├── NosEngagements.js    # Engagements & valeurs
│   │   └── Panier.js            # Panier d'achat
│   ├── App.js                   # Application principale
│   ├── App.css                  # Styles
│   └── index.js
├── amplify.yml                  # Configuration Amplify
└── package.json
```

## 🛍️ Produits

Le site présente 6 produits répartis en 4 gammes:

1. **Ligne Vitalité**: Boosters d'énergie naturels (29,99€ - 39,99€)
2. **Ligne Sérénité**: Solutions anti-stress (34,99€)
3. **Ligne Immunité**: Renfort des défenses naturelles (32,99€)
4. **Ligne Enfants**: Compléments adaptés aux plus jeunes (24,99€)
5. **Pack Premium**: Cure complète 3 mois (89,99€)

## 🌍 Engagements

- 100% ingrédients naturels et bio certifiés
- Extraction à froid brevetée
- Emballages 100% recyclables
- 1% du CA reversé à la biodiversité
- Programme de reforestation actif
- Made in France (Alpes françaises)

## 🎯 Positionnement

- Milieu de gamme premium
- Prix: 25-45€ pour un mois de traitement
- Distribution: Pharmacies, magasins bio, e-commerce
- Cible: CSP+ urbains, 25-55 ans, sensibles à l'environnement

## 🔧 Personnalisation

### Modifier les produits
Éditer `src/pages/NosProduits.js` et mettre à jour le tableau `products`.

### Changer les couleurs
Modifier les variables de couleur dans `src/App.css`:
- Vert sauge: `#7a9b76`
- Brun terre: `#8b7355`

### Ajouter des images produits
Remplacer les icônes emoji par des images dans le composant `product-image`.

## 📈 Améliorations Futures

- Intégration paiement (Stripe/PayPal)
- Authentification utilisateur
- Gestion d'inventaire
- Suivi de commandes
- Avis clients
- Newsletter
- Programme de fidélité
- Consultation personnalisée en ligne

## 🛠️ Technologies

- React 19
- React Router DOM 7
- AWS Amplify 6
- CSS3

## 📄 Licence

© 2026 NatureMama Heritage. Tous droits réservés.

## 📞 Contact

- Email: contact@naturemamaheritage.fr
- Tél: +33 (0)1 23 45 67 89

---

**Note**: Ce site est prêt pour le déploiement sur AWS Amplify. Consultez `DEPLOYMENT_GUIDE.md` pour des instructions détaillées.
