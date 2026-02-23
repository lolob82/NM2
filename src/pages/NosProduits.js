import React from 'react';
import { useCart } from '../context/CartContext';

function NosProduits() {
  const { addToCart } = useCart();

  const products = [
    {
      id: 1,
      name: 'Vitalité Boost',
      category: 'Ligne Vitalité',
      price: 29.99,
      description: 'Booster d\'énergie naturel pour retrouver votre vitalité quotidienne',
      icon: '⚡',
      benefits: 'Énergie naturelle, concentration, vitalité'
    },
    {
      id: 2,
      name: 'Sérénité Plus',
      category: 'Ligne Sérénité',
      price: 34.99,
      description: 'Solution anti-stress pour retrouver calme et équilibre',
      icon: '🧘',
      benefits: 'Relaxation, sommeil, gestion du stress'
    },
    {
      id: 3,
      name: 'Immunité Forte',
      category: 'Ligne Immunité',
      price: 32.99,
      description: 'Renforce vos défenses naturelles toute l\'année',
      icon: '🛡️',
      benefits: 'Défenses immunitaires, résistance, protection'
    },
    {
      id: 4,
      name: 'Junior Vitalité',
      category: 'Ligne Enfants',
      price: 24.99,
      description: 'Compléments adaptés aux besoins des plus jeunes',
      icon: '👶',
      benefits: 'Croissance, concentration, immunité'
    },
    {
      id: 5,
      name: 'Pack Bien-être Complet',
      category: 'Pack Premium',
      price: 89.99,
      description: 'Cure complète combinant nos 3 meilleures formules',
      icon: '🎁',
      benefits: 'Programme complet 3 mois',
      badge: 'Meilleure Valeur'
    },
    {
      id: 6,
      name: 'Vitalité Intense',
      category: 'Ligne Vitalité',
      price: 39.99,
      description: 'Formule renforcée pour les périodes exigeantes',
      icon: '💪',
      benefits: 'Performance, endurance, récupération'
    }
  ];

  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`${product.name} ajouté au panier !`);
  };

  return (
    <div className="page">
      <h1 style={{ textAlign: 'center', marginBottom: '1rem', color: '#7a9b76', fontSize: '2.5rem' }}>
        Nos Produits
      </h1>
      <p style={{ textAlign: 'center', marginBottom: '1rem', color: '#666', fontSize: '1.2rem' }}>
        Des compléments alimentaires 100% naturels et scientifiquement prouvés
      </p>
      <p style={{ textAlign: 'center', marginBottom: '3rem', color: '#8b7355', fontStyle: 'italic' }}>
        Disponibles en pharmacie et sur NatureMamaHeritage.com
      </p>

      <div style={{ background: '#f5f7f4', padding: '2rem', borderRadius: '15px', marginBottom: '3rem', textAlign: 'center' }}>
        <h2 style={{ color: '#7a9b76', marginBottom: '1rem' }}>Nos Gammes</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
          <span style={{ background: 'white', padding: '0.5rem 1rem', borderRadius: '20px', border: '2px solid #7a9b76' }}>
            🌟 Ligne Vitalité
          </span>
          <span style={{ background: 'white', padding: '0.5rem 1rem', borderRadius: '20px', border: '2px solid #7a9b76' }}>
            🧘 Ligne Sérénité
          </span>
          <span style={{ background: 'white', padding: '0.5rem 1rem', borderRadius: '20px', border: '2px solid #7a9b76' }}>
            🛡️ Ligne Immunité
          </span>
          <span style={{ background: 'white', padding: '0.5rem 1rem', borderRadius: '20px', border: '2px solid #7a9b76' }}>
            👶 Ligne Enfants
          </span>
        </div>
      </div>

      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            {product.badge && <div className="product-badge">{product.badge}</div>}
            <div className="product-image">
              <span style={{ fontSize: '5rem' }}>{product.icon}</span>
            </div>
            <div className="product-info">
              <div className="product-category">{product.category}</div>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p style={{ fontSize: '0.9rem', color: '#7a9b76', fontWeight: '500', marginTop: '0.5rem' }}>
                ✓ {product.benefits}
              </p>
              <div className="product-price">{product.price.toFixed(2)}€</div>
              <div className="product-duration">Cure d'un mois</div>
              <button 
                className="buy-button"
                onClick={() => handleAddToCart(product)}
              >
                Ajouter au panier
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '4rem', padding: '2rem', background: 'linear-gradient(135deg, #f5f7f4 0%, #e8ede6 100%)', borderRadius: '15px' }}>
        <h2 style={{ color: '#7a9b76', textAlign: 'center', marginBottom: '1.5rem' }}>
          Pourquoi choisir nos compléments ?
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🌿</div>
            <h4>100% Naturel</h4>
            <p style={{ fontSize: '0.9rem', color: '#666' }}>Ingrédients bio certifiés</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔬</div>
            <h4>Scientifiquement Prouvé</h4>
            <p style={{ fontSize: '0.9rem', color: '#666' }}>Efficacité testée</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🇫🇷</div>
            <h4>Made in France</h4>
            <p style={{ fontSize: '0.9rem', color: '#666' }}>Fabriqué dans les Alpes</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>♻️</div>
            <h4>Éco-Responsable</h4>
            <p style={{ fontSize: '0.9rem', color: '#666' }}>Packaging recyclable</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NosProduits;
