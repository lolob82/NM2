const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');
const { SESClient, SendEmailCommand } = require('@aws-sdk/client-ses');

const dynamoClient = new DynamoDBClient({ region: 'us-east-1' });
const docClient = DynamoDBDocumentClient.from(dynamoClient);
const sesClient = new SESClient({ region: 'us-east-1' });

// Générer un numéro de commande unique
function generateOrderId() {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000);
  return `NMH-${timestamp}-${random}`;
}

// Créer l'email HTML avec le design du site
function createEmailHTML(orderData, orderId) {
  const itemsHTML = orderData.items.map(item => `
    <tr>
      <td style="padding: 15px; border-bottom: 1px solid #e8ede6;">
        <strong>${item.name}</strong><br>
        <span style="color: #8b7355; font-size: 0.9em;">${item.category}</span>
      </td>
      <td style="padding: 15px; border-bottom: 1px solid #e8ede6; text-align: center;">${item.quantity}</td>
      <td style="padding: 15px; border-bottom: 1px solid #e8ede6; text-align: right;">${item.price.toFixed(2)}€</td>
      <td style="padding: 15px; border-bottom: 1px solid #e8ede6; text-align: right; font-weight: 600;">${(item.price * item.quantity).toFixed(2)}€</td>
    </tr>
  `).join('');

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: 'Helvetica Neue', Arial, sans-serif; background-color: #fafaf8;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #fafaf8; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: white; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 20px rgba(139, 157, 131, 0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #8b9d83 0%, #6b7d63 100%); padding: 40px 30px; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 28px; font-weight: 300; letter-spacing: 1px;">NatureMama Heritage</h1>
              <p style="color: white; margin: 10px 0 0 0; font-size: 14px; font-style: italic; opacity: 0.9;">La force de la nature pour votre bien-être</p>
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <h2 style="color: #8b9d83; margin: 0 0 20px 0; font-size: 24px; font-weight: 400;">Confirmation de Commande</h2>
              
              <p style="color: #6a6a6a; line-height: 1.8; margin-bottom: 20px;">
                Bonjour <strong>${orderData.customer.fullName}</strong>,
              </p>
              
              <p style="color: #6a6a6a; line-height: 1.8; margin-bottom: 30px;">
                Nous avons bien reçu votre commande et nous vous remercions de votre confiance. Votre commande sera préparée avec soin et expédiée dans les plus brefs délais.
              </p>

              <!-- Order Info Box -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f3f0; border-radius: 15px; margin-bottom: 30px;">
                <tr>
                  <td style="padding: 20px;">
                    <p style="margin: 0 0 10px 0; color: #3a3a3a;">
                      <strong>Numéro de commande:</strong> ${orderId}
                    </p>
                    <p style="margin: 0; color: #3a3a3a;">
                      <strong>Date:</strong> ${new Date(orderData.orderDate).toLocaleDateString('fr-FR', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Order Items -->
              <h3 style="color: #8b9d83; margin: 30px 0 15px 0; font-size: 18px; font-weight: 400;">Détails de la Commande</h3>
              
              <table width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid #e8ede6; border-radius: 10px; overflow: hidden;">
                <thead>
                  <tr style="background-color: #f5f3f0;">
                    <th style="padding: 15px; text-align: left; color: #3a3a3a; font-weight: 500;">Produit</th>
                    <th style="padding: 15px; text-align: center; color: #3a3a3a; font-weight: 500;">Qté</th>
                    <th style="padding: 15px; text-align: right; color: #3a3a3a; font-weight: 500;">Prix Unit.</th>
                    <th style="padding: 15px; text-align: right; color: #3a3a3a; font-weight: 500;">Total</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemsHTML}
                  <tr>
                    <td colspan="3" style="padding: 20px; text-align: right; font-size: 18px; color: #8b9d83; font-weight: 600;">Total:</td>
                    <td style="padding: 20px; text-align: right; font-size: 18px; color: #8b9d83; font-weight: 600;">${orderData.total.toFixed(2)}€</td>
                  </tr>
                </tbody>
              </table>

              <!-- Shipping Address -->
              <h3 style="color: #8b9d83; margin: 30px 0 15px 0; font-size: 18px; font-weight: 400;">Adresse de Livraison</h3>
              
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f3f0; border-radius: 10px;">
                <tr>
                  <td style="padding: 20px;">
                    <p style="margin: 0; color: #3a3a3a; line-height: 1.8;">
                      ${orderData.customer.fullName}<br>
                      ${orderData.customer.street}<br>
                      ${orderData.customer.postalCode} ${orderData.customer.city}<br>
                      <br>
                      📧 ${orderData.customer.email}<br>
                      📱 ${orderData.customer.phone}
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Info Box -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background: linear-gradient(135deg, #f5f7f4 0%, #e8ede6 100%); border-radius: 15px; margin-top: 30px;">
                <tr>
                  <td style="padding: 25px; text-align: center;">
                    <p style="margin: 0 0 10px 0; color: #8b9d83; font-size: 16px; font-weight: 500;">🚚 Livraison Gratuite</p>
                    <p style="margin: 0; color: #6a6a6a; font-size: 14px; line-height: 1.6;">
                      Votre commande sera expédiée sous 2-3 jours ouvrés.<br>
                      Vous recevrez un email de suivi dès l'expédition.
                    </p>
                  </td>
                </tr>
              </table>

              <p style="color: #6a6a6a; line-height: 1.8; margin-top: 30px;">
                Si vous avez des questions concernant votre commande, n'hésitez pas à nous contacter à <a href="mailto:contact@naturemamaheritage.fr" style="color: #8b9d83; text-decoration: none;">contact@naturemamaheritage.fr</a>
              </p>

              <p style="color: #6a6a6a; line-height: 1.8; margin-top: 20px;">
                Merci de votre confiance,<br>
                <strong style="color: #8b9d83;">L'équipe NatureMama Heritage</strong>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #8b9d83; padding: 30px; text-align: center;">
              <p style="color: white; margin: 0 0 10px 0; font-size: 14px;">
                🌿 100% Naturel | 🔬 Scientifiquement Prouvé | 🇫🇷 Made in France | ♻️ Éco-Responsable
              </p>
              <p style="color: white; margin: 0; font-size: 12px; opacity: 0.8;">
                © 2026 NatureMama Heritage. Tous droits réservés.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

exports.handler = async (event) => {
  console.log('Event received:', JSON.stringify(event, null, 2));

  // CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json'
  };

  // Handle OPTIONS request for CORS
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: ''
    };
  }

  try {
    const orderData = JSON.parse(event.body);
    const orderId = generateOrderId();
    const timestamp = new Date().toISOString();

    // Préparer l'item pour DynamoDB
    const orderItem = {
      orderId: orderId,
      customerName: orderData.customer.fullName,
      customerEmail: orderData.customer.email,
      customerPhone: orderData.customer.phone,
      shippingAddress: {
        street: orderData.customer.street,
        postalCode: orderData.customer.postalCode,
        city: orderData.customer.city
      },
      items: orderData.items,
      total: orderData.total,
      orderDate: timestamp,
      status: 'pending'
    };

    // Sauvegarder dans DynamoDB
    await docClient.send(new PutCommand({
      TableName: process.env.ORDERS_TABLE_NAME,
      Item: orderItem
    }));

    console.log('Order saved to DynamoDB:', orderId);

    // Envoyer l'email de confirmation
    const emailHTML = createEmailHTML(orderData, orderId);
    
    const emailParams = {
      Source: process.env.SENDER_EMAIL,
      Destination: {
        ToAddresses: [orderData.customer.email]
      },
      Message: {
        Subject: {
          Data: `Confirmation de commande ${orderId} - NatureMama Heritage`,
          Charset: 'UTF-8'
        },
        Body: {
          Html: {
            Data: emailHTML,
            Charset: 'UTF-8'
          }
        }
      }
    };

    await sesClient.send(new SendEmailCommand(emailParams));
    console.log('Confirmation email sent to:', orderData.customer.email);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        orderId: orderId,
        message: 'Commande enregistrée avec succès'
      })
    };

  } catch (error) {
    console.error('Error processing order:', error);
    
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        error: 'Erreur lors du traitement de la commande',
        details: error.message
      })
    };
  }
};
