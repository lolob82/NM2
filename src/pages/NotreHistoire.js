import React from 'react';

function NotreHistoire() {
  return (
    <div className="page">
      <div className="content-section">
        <h1 style={{ textAlign: 'center', marginBottom: '3rem', color: '#7a9b76', fontSize: '2.5rem' }}>
          Notre Histoire
        </h1>
        
        <h2>Nos Origines</h2>
        <p>
          Née au cœur des Alpes françaises, NatureMama Heritage incarne la rencontre entre la sagesse 
          ancestrale des plantes et l'innovation scientifique moderne. Notre voyage a commencé en 2023, 
          inspiré par la richesse de la biodiversité française et le désir de proposer des solutions 
          naturelles accessibles à tous.
        </p>

        {/* Timeline Section */}
        <div style={{ margin: '4rem 0' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>
            Une Passion Familiale Transmise de Génération en Génération
          </h2>
          
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-image">
                <div className="timeline-icon">🌳</div>
                <div className="timeline-photo">
                  <img 
                    src={`${process.env.PUBLIC_URL}/images/tradition-familiale.jpg`}
                    alt="Agriculteur dans les champs - Tradition familiale NatureMama Heritage"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => {
                      console.error('Image failed to load');
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = '<span style="font-size: 4rem; opacity: 0.3;">🏔️</span>';
                    }}
                  />
                </div>
              </div>
              <div className="timeline-content">
                <div className="timeline-badge">Racines</div>
                <h3>Tradition Familiale</h3>
                <p>
                  Une passion familiale pour les remèdes naturels transmise de génération en génération 
                  dans la campagne française. Nos ancêtres cultivaient et préparaient des plantes 
                  médicinales selon des méthodes traditionnelles, créant un héritage précieux de 
                  connaissances botaniques.
                </p>
              </div>
            </div>

            <div className="timeline-item timeline-item-reverse">
              <div className="timeline-image">
                <div className="timeline-icon">✨</div>
                <div className="timeline-photo-placeholder">
                  <span style={{ fontSize: '4rem', opacity: 0.3 }}>🔬</span>
                </div>
              </div>
              <div className="timeline-content">
                <div className="timeline-badge">2023</div>
                <h3>Fondation</h3>
                <p>
                  NatureMama Heritage est née de la rencontre entre les secrets ancestraux et la 
                  validation scientifique moderne. Nous avons uni la sagesse traditionnelle avec les 
                  technologies d'extraction innovantes pour créer des compléments alimentaires d'exception, 
                  alliant efficacité prouvée et respect de la nature.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-image">
                <div className="timeline-icon">🏆</div>
                <div className="timeline-photo-placeholder">
                  <span style={{ fontSize: '4rem', opacity: 0.3 }}>🇫🇷</span>
                </div>
              </div>
              <div className="timeline-content">
                <div className="timeline-badge">Aujourd'hui</div>
                <h3>Excellence</h3>
                <p>
                  Des compléments alimentaires naturels de haute qualité, certifiés bio, fabriqués en 
                  France avec une traçabilité complète. Chaque produit incarne notre engagement envers 
                  l'excellence, la transparence et le bien-être de nos clients, tout en préservant 
                  l'environnement pour les générations futures.
                </p>
              </div>
            </div>
          </div>
        </div>

        <h2>Notre Philosophie</h2>
        <p>
          NatureMama Heritage s'engage à créer des compléments alimentaires d'excellence, en harmonie 
          avec la nature et respectueux de l'environnement. Notre mission est de démocratiser l'accès 
          à des solutions naturelles de haute qualité, tout en préservant les ressources naturelles 
          pour les générations futures.
        </p>

        <h2>Ce qui nous rend uniques</h2>
        <div className="values-grid">
          <div className="value-card">
            <h3>🔍 Traçabilité Complète</h3>
            <p>Chaque ingrédient est tracé de sa source jusqu'à votre flacon</p>
          </div>
          <div className="value-card">
            <h3>🤝 Partenariats Locaux</h3>
            <p>Collaborations exclusives avec des producteurs français de confiance</p>
          </div>
          <div className="value-card">
            <h3>⚗️ Extraction Brevetée</h3>
            <p>Processus d'extraction à froid préservant l'intégrité des principes actifs</p>
          </div>
          <div className="value-card">
            <h3>✓ Certifications</h3>
            <p>Bio européenne et label "Entreprise à Mission"</p>
          </div>
        </div>

        <h2>Notre Processus Unique</h2>
        <p>
          Nos produits sont élaborés selon un processus unique combinant :
        </p>
        <ul>
          <li>Extraction à froid des principes actifs pour préserver leur efficacité</li>
          <li>Formulation synergique des ingrédients pour une action optimale</li>
          <li>Conservation naturelle sans additifs chimiques</li>
          <li>Packaging éco-responsable 100% recyclable</li>
        </ul>

        <h2>Notre Positionnement</h2>
        <p>
          Nous proposons des produits milieu de gamme premium : accessibles mais qualitatifs. 
          Nos compléments sont disponibles de 25€ à 45€ pour un mois de traitement, un prix 
          juste qui reflète la qualité exceptionnelle de nos ingrédients et de notre processus 
          de fabrication.
        </p>

        <h2>Où nous trouver</h2>
        <p>
          Nos produits sont disponibles en pharmacies, magasins bio, et sur notre site e-commerce. 
          Nous privilégions une distribution sélective pour garantir un conseil de qualité et 
          préserver l'intégrité de nos produits.
        </p>
      </div>
    </div>
  );
}

export default NotreHistoire;
