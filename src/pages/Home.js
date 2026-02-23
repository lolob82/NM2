import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <h1>NatureMama Heritage</h1>
          <p className="subtitle">La force de la nature pour votre bien-être</p>
          <p>Fusion de la sagesse ancestrale des plantes avec la science moderne. Pour tous.</p>
          <Link to="/nos-produits" className="cta-button">Découvrir nos produits</Link>
        </div>
      </section>

      <div className="page">
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', color: '#7a9b76', fontSize: '2.5rem' }}>
          Pourquoi choisir NatureMama Heritage ?
        </h2>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🌿</div>
            <h3>100% Naturel</h3>
            <p>Ingrédients bio certifiés, soigneusement sélectionnés des Alpes françaises</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔬</div>
            <h3>Science & Tradition</h3>
            <p>Extraction à froid brevetée préservant l'intégrité des principes actifs</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌍</div>
            <h3>Éco-Responsable</h3>
            <p>Emballages 100% recyclables et 1% du CA reversé à la biodiversité</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">✓</div>
            <h3>Traçabilité Totale</h3>
            <p>Partenariats exclusifs avec des producteurs locaux de confiance</p>
          </div>
        </div>

        <div style={{ textAlign: 'center', margin: '4rem 0', padding: '3rem', background: 'linear-gradient(135deg, #f5f7f4 0%, #e8ede6 100%)', borderRadius: '15px' }}>
          <h2 style={{ color: '#7a9b76', marginBottom: '1rem' }}>Nos produits allient tradition ancestrale et innovation scientifique</h2>
          <p style={{ fontSize: '1.1rem', color: '#666', maxWidth: '800px', margin: '0 auto 2rem' }}>
            Des ingrédients 100% naturels, soigneusement sélectionnés et testés pour leur efficacité. 
            Faites confiance à la puissance de la nature et rejoignez notre communauté engagée.
          </p>
          <Link to="/nos-produits" className="cta-button">Voir nos gammes</Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
