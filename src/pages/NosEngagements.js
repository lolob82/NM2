import React from 'react';

function NosEngagements() {
  return (
    <div className="page">
      <div className="content-section">
        <h1 style={{ textAlign: 'center', marginBottom: '3rem', color: '#7a9b76', fontSize: '2.5rem' }}>
          Nos Engagements
        </h1>
        
        <div style={{ background: 'linear-gradient(135deg, #f5f7f4 0%, #e8ede6 100%)', padding: '2rem', borderRadius: '15px', marginBottom: '3rem', textAlign: 'center' }}>
          <h2 style={{ color: '#7a9b76', marginBottom: '1rem' }}>Notre Mission</h2>
          <p style={{ fontSize: '1.2rem', color: '#555', maxWidth: '800px', margin: '0 auto' }}>
            Créer des compléments alimentaires d'excellence, en harmonie avec la nature et respectueux 
            de l'environnement. Démocratiser l'accès à des solutions naturelles de haute qualité, tout 
            en préservant les ressources naturelles pour les générations futures.
          </p>
        </div>

        <h2>Nos Valeurs Fondamentales</h2>
        
        <div className="values-grid">
          <div className="value-card">
            <h3>🌿 Authenticité</h3>
            <p>
              Nous restons fidèles aux recettes traditionnelles et aux méthodes ancestrales. 
              Aucun compromis sur la qualité pour la commodité ou le profit. Chaque produit 
              reflète notre engagement envers l'authenticité.
            </p>
          </div>

          <div className="value-card">
            <h3>🌍 Durabilité</h3>
            <p>
              Chaque décision considère son impact environnemental. Du sourcing au packaging, 
              nous choisissons systématiquement la voie qui protège notre planète. Emballages 
              100% recyclables et programme de reforestation actif.
            </p>
          </div>

          <div className="value-card">
            <h3>✨ Excellence</h3>
            <p>
              Nous utilisons uniquement les meilleurs ingrédients bio, soigneusement sélectionnés 
              et testés pour garantir pureté et efficacité. Notre processus d'extraction breveté 
              préserve l'intégrité des principes actifs.
            </p>
          </div>

          <div className="value-card">
            <h3>🤝 Communauté</h3>
            <p>
              Nous soutenons les agriculteurs locaux, artisans et communautés. Nos partenariats 
              exclusifs avec des producteurs français créent des relations bénéfiques pour tous.
            </p>
          </div>
        </div>

        <h2>Notre Engagement Environnemental</h2>
        <div style={{ background: '#f5f7f4', padding: '2rem', borderRadius: '15px', marginBottom: '2rem' }}>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '2rem' }}>🌱</span>
              <div>
                <strong>1% du CA reversé</strong> à des projets de préservation de la biodiversité
              </div>
            </li>
            <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '2rem' }}>♻️</span>
              <div>
                <strong>Emballages 100% recyclables</strong> conçus pour minimiser notre empreinte
              </div>
            </li>
            <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '2rem' }}>🌳</span>
              <div>
                <strong>Programme de reforestation</strong> actif dans les Alpes françaises
              </div>
            </li>
            <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '2rem' }}>🇫🇷</span>
              <div>
                <strong>Production locale</strong> pour réduire notre empreinte carbone
              </div>
            </li>
          </ul>
        </div>

        <h2>Transparence et Traçabilité</h2>
        <p>
          Nous nous engageons à une transparence totale. Vous méritez de savoir exactement ce qui 
          entre dans nos produits, d'où cela vient et comment c'est fabriqué. Nous sommes fiers 
          de notre processus et heureux de le partager avec vous.
        </p>
        <ul>
          <li>Traçabilité complète de chaque ingrédient de sa source à votre flacon</li>
          <li>Certification bio européenne et label "Entreprise à Mission"</li>
          <li>Tests rigoureux de qualité et d'efficacité</li>
          <li>Communication ouverte sur nos méthodes et nos partenaires</li>
        </ul>

        <h2>Notre Identité Visuelle</h2>
        <p>
          Notre design épuré et élégant évoque la pureté et l'authenticité. Nos couleurs - vert 
          sauge, brun terre et blanc naturel - reflètent notre connexion profonde avec la nature 
          et notre engagement envers des produits authentiques.
        </p>

        <h2>Expérience Client Premium</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">💬</div>
            <h3>Consultation Personnalisée</h3>
            <p>Service en ligne pour vous guider vers les produits adaptés</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎁</div>
            <h3>Programme de Fidélité</h3>
            <p>Récompenses écologiques pour nos clients engagés</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Communauté Active</h3>
            <p>Rejoignez notre communauté sur les réseaux sociaux</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Service Expert</h3>
            <p>Équipe réactive et compétente à votre écoute</p>
          </div>
        </div>

        <div style={{ marginTop: '3rem', padding: '2rem', background: 'linear-gradient(135deg, #7a9b76 0%, #5f7a5c 100%)', borderRadius: '15px', color: 'white', textAlign: 'center' }}>
          <h2 style={{ color: 'white', marginBottom: '1rem' }}>Notre Promesse</h2>
          <p style={{ fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto' }}>
            Ensemble, nous créons un avenir plus sain et plus durable - un produit naturel à la fois. 
            Rejoignez-nous dans cette mission pour votre bien-être et celui de notre planète.
          </p>
        </div>
      </div>
    </div>
  );
}

export default NosEngagements;
