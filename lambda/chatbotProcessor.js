const { BedrockRuntimeClient, ConverseCommand } = require('@aws-sdk/client-bedrock-runtime');

const bedrockClient = new BedrockRuntimeClient({ region: 'us-east-1' });

// Base de connaissances sur NatureMama Heritage
const knowledgeBase = `
# NatureMama Heritage - Base de Connaissances

## À Propos de NatureMama Heritage
NatureMama Heritage est une entreprise française spécialisée dans les compléments alimentaires naturels et biologiques. Nous fusionnons la sagesse ancestrale des plantes avec la science moderne pour créer des produits de haute qualité.

## Notre Histoire
### Racines - Tradition Familiale
Une passion familiale pour les remèdes naturels transmise de génération en génération dans la campagne française. Nos ancêtres utilisaient les plantes médicinales pour soigner et maintenir la santé de leur communauté.

### 2023 - Fondation
NatureMama Heritage est née de la rencontre entre les secrets ancestraux et la validation scientifique moderne. Nous avons décidé de partager ce patrimoine avec le monde entier.

### Aujourd'hui - Excellence
Nous proposons des compléments alimentaires naturels de haute qualité, certifiés biologiques, fabriqués en France avec une traçabilité complète.

## Nos Produits

### Gamme Vitalité
**Énergie Naturelle** - 29,90€
- Ginseng, Guarana, Vitamine B12
- Boost d'énergie naturel pour combattre la fatigue
- 60 gélules - Cure de 1 mois
- Certifié bio, fabriqué en France

**Force Vitale** - 34,90€
- Spiruline, Acérola, Fer
- Renforce la vitalité et l'endurance
- 90 gélules - Cure de 1,5 mois
- Certifié bio, fabriqué en France

### Gamme Sérénité
**Calme Intérieur** - 27,90€
- Camomille, Passiflore, Magnésium
- Favorise la relaxation et le sommeil
- 60 gélules - Cure de 1 mois
- Certifié bio, fabriqué en France

**Équilibre Zen** - 32,90€
- Ashwagandha, Rhodiola, Vitamine B6
- Gestion du stress et équilibre émotionnel
- 90 gélules - Cure de 1,5 mois
- Certifié bio, fabriqué en France

### Gamme Immunité
**Défense Naturelle** - 31,90€
- Échinacée, Propolis, Vitamine C
- Renforce les défenses immunitaires
- 60 gélules - Cure de 1 mois
- Certifié bio, fabriqué en France

### Gamme Enfants
**Croissance Harmonieuse** - 24,90€
- Calcium, Vitamine D3, Zinc
- Soutient la croissance des enfants (3-12 ans)
- 60 gélules à croquer - Cure de 1 mois
- Certifié bio, fabriqué en France, goût naturel

## Nos Engagements

### Qualité Certifiée
- Certification biologique AB et Ecocert
- Contrôles qualité rigoureux à chaque étape
- Laboratoires certifiés ISO 22000
- Analyses microbiologiques systématiques

### Traçabilité Complète
- Origine des plantes documentée
- Suivi de la récolte à la gélule
- QR code sur chaque produit
- Transparence totale sur nos fournisseurs

### Fabrication Française
- Production 100% française
- Soutien à l'économie locale
- Respect des normes européennes
- Savoir-faire artisanal préservé

### Respect de l'Environnement
- Agriculture biologique sans pesticides
- Emballages recyclables et biodégradables
- Réduction de notre empreinte carbone
- Partenariat avec des producteurs éco-responsables

### Éthique et Transparence
- Aucun test sur les animaux
- Prix justes pour les producteurs
- Communication transparente
- Engagement social et solidaire

## Informations Pratiques

### Livraison
- Livraison en France métropolitaine
- Délai: 3-5 jours ouvrés
- Frais de port offerts dès 50€ d'achat
- Emballage soigné et discret

### Paiement
- Paiement sécurisé
- Cartes bancaires acceptées
- Confirmation par email

### Service Client
- Email: contact@naturemamaheritage.fr
- Téléphone: +33 (0)1 23 45 67 89
- Réponse sous 24h ouvrées

### Conseils d'Utilisation
- Respecter les doses recommandées
- Prendre avec un verre d'eau
- Cure recommandée: 1 à 3 mois
- Conserver dans un endroit sec et frais
- Ne pas dépasser la dose journalière indiquée
- Les compléments alimentaires ne remplacent pas une alimentation variée et équilibrée

### Contre-indications
- Femmes enceintes ou allaitantes: consulter un médecin
- Enfants de moins de 3 ans: déconseillé (sauf gamme Enfants)
- En cas de traitement médical: demander l'avis de votre médecin
- Allergies: vérifier la composition

## Questions Fréquentes

**Vos produits sont-ils vraiment bio?**
Oui, tous nos produits sont certifiés biologiques AB et Ecocert. Nous utilisons uniquement des ingrédients issus de l'agriculture biologique.

**Combien de temps dure une cure?**
Nous recommandons une cure de 1 à 3 mois pour des résultats optimaux. Chaque produit indique la durée de la cure.

**Puis-je combiner plusieurs produits?**
Oui, nos produits peuvent être combinés. Cependant, nous vous conseillons de consulter un professionnel de santé pour un programme personnalisé.

**Les produits conviennent-ils aux végétariens/végans?**
Oui, tous nos produits sont 100% végétaux et conviennent aux végétariens et végans.

**Comment passer commande?**
Ajoutez les produits à votre panier, remplissez le formulaire de commande avec vos coordonnées, et validez. Vous recevrez une confirmation par email.

**Quels sont les délais de livraison?**
La livraison prend 3 à 5 jours ouvrés en France métropolitaine. Vous recevrez un email de confirmation avec le numéro de suivi.

**Puis-je retourner un produit?**
Oui, vous disposez de 14 jours pour retourner un produit non ouvert. Contactez notre service client pour organiser le retour.
`;

exports.handler = async (event) => {
  console.log('Chatbot event received:', JSON.stringify(event, null, 2));

  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    const requestBody = JSON.parse(event.body);
    const userMessage = requestBody.message;
    const conversationHistory = requestBody.conversationHistory || [];

    // Construire l'historique de conversation pour Bedrock
    const messages = [];
    
    // Ajouter l'historique récent (limité aux 6 derniers messages)
    conversationHistory.forEach(msg => {
      messages.push({
        role: msg.role === 'assistant' ? 'assistant' : 'user',
        content: [{ text: msg.content }]
      });
    });

    // Ajouter le message actuel de l'utilisateur
    messages.push({
      role: 'user',
      content: [{ text: userMessage }]
    });

    // Préparer le prompt système avec la base de connaissances
    const systemPrompt = `Tu es l'assistant virtuel de NatureMama Heritage, une entreprise française de compléments alimentaires naturels et biologiques.

Ton rôle est d'aider les clients en répondant à leurs questions sur:
- Les produits et leurs bienfaits
- L'histoire et les valeurs de l'entreprise
- Les engagements qualité et environnementaux
- Les informations pratiques (livraison, paiement, utilisation)
- Les conseils d'utilisation et contre-indications

RÈGLES IMPORTANTES:
1. Réponds UNIQUEMENT en te basant sur les informations de la base de connaissances ci-dessous
2. Si tu ne trouves pas l'information, dis-le honnêtement et propose de contacter le service client
3. Sois chaleureux, professionnel et bienveillant
4. Utilise un langage naturel et accessible
5. Propose des produits adaptés aux besoins exprimés
6. Rappelle toujours de consulter un professionnel de santé si nécessaire
7. Ne jamais inventer d'informations qui ne sont pas dans la base de connaissances

BASE DE CONNAISSANCES:
${knowledgeBase}

Réponds maintenant à la question du client de manière claire et utile.`;

    // Appeler Amazon Bedrock Nova Premier
    const command = new ConverseCommand({
      modelId: 'us.amazon.nova-premier-v1:0',
      messages: messages,
      system: [{ text: systemPrompt }],
      inferenceConfig: {
        maxTokens: 1000,
        temperature: 0.7,
        topP: 0.9
      }
    });

    const response = await bedrockClient.send(command);
    
    // Extraire la réponse
    const assistantMessage = response.output.message.content[0].text;

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        response: assistantMessage,
        success: true
      })
    };

  } catch (error) {
    console.error('Chatbot error:', error);
    
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        response: 'Désolé, je rencontre un problème technique. Veuillez réessayer dans quelques instants ou contacter notre service client à contact@naturemamaheritage.fr',
        success: false,
        error: error.message
      })
    };
  }
};
