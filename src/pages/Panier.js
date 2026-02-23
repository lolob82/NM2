import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Panier() {
  const { cartItems, removeFromCart, updateQuantity, getTotal, clearCart } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    street: '',
    postalCode: '',
    city: '',
    phone: ''
  });
  const [errors, setErrors] = useState({});

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePhone = (phone) => {
    const re = /^(\+33|0)[1-9](\d{2}){4}$/;
    return re.test(phone.replace(/\s/g, ''));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Le nom complet est requis';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est requis';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Format d\'email invalide';
    }

    if (!formData.street.trim()) {
      newErrors.street = 'L\'adresse est requise';
    }

    if (!formData.postalCode.trim()) {
      newErrors.postalCode = 'Le code postal est requis';
    } else if (!/^\d{5}$/.test(formData.postalCode)) {
      newErrors.postalCode = 'Code postal invalide (5 chiffres)';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'La ville est requise';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Le téléphone est requis';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Format de téléphone invalide (ex: 0612345678 ou +33612345678)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const orderData = {
        customer: formData,
        items: cartItems,
        total: getTotal(),
        orderDate: new Date().toISOString()
      };

      const apiUrl = process.env.REACT_APP_API_URL || 'YOUR_API_GATEWAY_URL';
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData)
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la commande');
      }

      const result = await response.json();

      alert(`Commande confirmée ! Numéro de commande: ${result.orderId}\n\nVous allez recevoir un email de confirmation à ${formData.email}`);
      
      clearCart();
      setFormData({
        fullName: '',
        email: '',
        street: '',
        postalCode: '',
        city: '',
        phone: ''
      });
      setShowCheckout(false);

    } catch (error) {
      console.error('Erreur:', error);
      alert('Une erreur est survenue lors de la commande. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="page">
        <div className="cart-empty">
          <div className="cart-empty-icon">🛒</div>
          <h2 style={{ color: 'var(--sage-green)', marginBottom: '1rem' }}>Votre panier est vide</h2>
          <p style={{ color: 'var(--text-light)', marginBottom: '2rem' }}>
            Découvrez nos produits naturels et ajoutez-les à votre panier
          </p>
          <Link to="/nos-produits" className="cta-button">
            Découvrir nos produits
          </Link>
        </div>
      </div>
    );
  }

  if (showCheckout) {
    return (
      <div className="page">
        <h1 style={{ textAlign: 'center', marginBottom: '3rem', color: 'var(--sage-green)', fontSize: '2.5rem' }}>
          Finaliser la Commande
        </h1>

        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <form onSubmit={handleSubmitOrder} className="checkout-form">
            <div className="form-section">
              <h3>Informations de Contact</h3>
              
              <div className="form-group">
                <label>Nom Complet *</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className={errors.fullName ? 'error' : ''}
                  placeholder="Jean Dupont"
                />
                {errors.fullName && <span className="error-message">{errors.fullName}</span>}
              </div>

              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={errors.email ? 'error' : ''}
                  placeholder="jean.dupont@example.com"
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label>Téléphone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={errors.phone ? 'error' : ''}
                  placeholder="0612345678"
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>
            </div>

            <div className="form-section">
              <h3>Adresse de Livraison</h3>
              
              <div className="form-group">
                <label>Rue et Numéro *</label>
                <input
                  type="text"
                  name="street"
                  value={formData.street}
                  onChange={handleInputChange}
                  className={errors.street ? 'error' : ''}
                  placeholder="123 Rue de la Paix"
                />
                {errors.street && <span className="error-message">{errors.street}</span>}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Code Postal *</label>
                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    className={errors.postalCode ? 'error' : ''}
                    placeholder="75001"
                    maxLength="5"
                  />
                  {errors.postalCode && <span className="error-message">{errors.postalCode}</span>}
                </div>

                <div className="form-group">
                  <label>Ville *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className={errors.city ? 'error' : ''}
                    placeholder="Paris"
                  />
                  {errors.city && <span className="error-message">{errors.city}</span>}
                </div>
              </div>
            </div>

            <div className="order-summary-checkout">
              <h3>Récapitulatif de la Commande</h3>
              {cartItems.map(item => (
                <div key={item.id} className="summary-item">
                  <span>{item.name} x {item.quantity}</span>
                  <span>{(item.price * item.quantity).toFixed(2)}€</span>
                </div>
              ))}
              <div className="summary-total">
                <span>Total</span>
                <span>{getTotal().toFixed(2)}€</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <button
                type="button"
                onClick={() => setShowCheckout(false)}
                className="btn-secondary"
                disabled={isSubmitting}
              >
                ← Retour au panier
              </button>
              <button
                type="submit"
                className="checkout-button"
                disabled={isSubmitting}
                style={{ flex: 1 }}
              >
                {isSubmitting ? 'Traitement...' : 'Confirmer la Commande'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <h1 style={{ textAlign: 'center', marginBottom: '3rem', color: 'var(--sage-green)', fontSize: '2.5rem' }}>
        Mon Panier
      </h1>

      <div className="cart-items">
        {cartItems.map(item => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-image">
              {item.icon || '🌿'}
            </div>
            <div className="cart-item-details">
              <h3>{item.name}</h3>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>{item.category}</p>
              <p style={{ color: 'var(--sage-green)', fontWeight: '600', marginTop: '0.5rem' }}>
                {item.price.toFixed(2)}€
              </p>
              <div className="cart-item-quantity">
                <button 
                  className="quantity-btn"
                  onClick={() => updateQuantity(item.id, -1)}
                >
                  -
                </button>
                <span style={{ fontWeight: '600', minWidth: '30px', textAlign: 'center' }}>
                  {item.quantity}
                </span>
                <button 
                  className="quantity-btn"
                  onClick={() => updateQuantity(item.id, 1)}
                >
                  +
                </button>
              </div>
              <button 
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Retirer
              </button>
            </div>
            <div style={{ fontWeight: '700', color: 'var(--sage-green)', fontSize: '1.2rem' }}>
              {(item.price * item.quantity).toFixed(2)}€
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3 style={{ color: 'var(--sage-green)', marginBottom: '1rem' }}>Récapitulatif</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span>Sous-total:</span>
          <span>{getTotal().toFixed(2)}€</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span>Livraison:</span>
          <span style={{ color: 'var(--sage-green)', fontWeight: '600' }}>Gratuite</span>
        </div>
        <hr style={{ margin: '1rem 0', border: 'none', borderTop: '2px solid #ddd' }} />
        <div className="cart-total">
          Total: {getTotal().toFixed(2)}€
        </div>
        <button 
          className="checkout-button"
          onClick={() => setShowCheckout(true)}
        >
          Procéder au paiement
        </button>
        <Link 
          to="/nos-produits" 
          style={{ 
            display: 'block', 
            textAlign: 'center', 
            marginTop: '1rem', 
            color: 'var(--sage-green)',
            textDecoration: 'none'
          }}
        >
          ← Continuer mes achats
        </Link>
      </div>

      <div style={{ marginTop: '3rem', padding: '2rem', background: 'var(--cream)', borderRadius: '15px' }}>
        <h3 style={{ color: 'var(--sage-green)', marginBottom: '1rem' }}>🚚 Livraison gratuite</h3>
        <p style={{ marginBottom: '1rem' }}>
          Profitez de la livraison gratuite sur toutes vos commandes en France métropolitaine.
        </p>
        <h3 style={{ color: 'var(--sage-green)', marginBottom: '1rem' }}>✓ Paiement sécurisé</h3>
        <p style={{ marginBottom: '1rem' }}>
          Vos données sont protégées. Paiement 100% sécurisé.
        </p>
        <h3 style={{ color: 'var(--sage-green)', marginBottom: '1rem' }}>♻️ Engagement écologique</h3>
        <p>
          Emballage recyclable et 1% de votre achat reversé à la préservation de la biodiversité.
        </p>
      </div>
    </div>
  );
}

export default Panier;
