import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import { CartProvider, useCart } from './context/CartContext';
import Home from './pages/Home';
import NotreHistoire from './pages/NotreHistoire';
import NosProduits from './pages/NosProduits';
import NosEngagements from './pages/NosEngagements';
import Panier from './pages/Panier';
import Chatbot from './components/Chatbot';

function Navigation() {
  const { getItemCount } = useCart();
  const itemCount = getItemCount();

  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="logo">
              <span className="logo-main">NatureMama Heritage</span>
              <span className="logo-tagline">La force de la nature pour votre bien-être</span>
            </Link>
            <ul className="nav-menu">
              <li><Link to="/notre-histoire">Notre Histoire</Link></li>
              <li><Link to="/nos-produits">Nos Produits</Link></li>
              <li><Link to="/nos-engagements">Nos Engagements</Link></li>
              <li>
                <Link to="/panier" className="cart-link">
                  🛒 Panier {itemCount > 0 && <span className="cart-badge">({itemCount})</span>}
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/notre-histoire" element={<NotreHistoire />} />
          <Route path="/nos-produits" element={<NosProduits />} />
          <Route path="/nos-engagements" element={<NosEngagements />} />
          <Route path="/panier" element={<Panier />} />
        </Routes>

        <Chatbot />

        <footer className="footer">
          <div className="footer-content">
            <div className="footer-section">
              <h3>NatureMama Heritage</h3>
              <p>Fusion de la sagesse ancestrale des plantes avec la science moderne</p>
            </div>
            <div className="footer-section">
              <h4>Navigation</h4>
              <ul>
                <li><Link to="/notre-histoire">Notre Histoire</Link></li>
                <li><Link to="/nos-produits">Nos Produits</Link></li>
                <li><Link to="/nos-engagements">Nos Engagements</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Contact</h4>
              <p>Email: contact@naturemamaheritage.fr</p>
              <p>Tél: +33 (0)1 23 45 67 89</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 NatureMama Heritage. Tous droits réservés.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

function App() {
  return (
    <CartProvider>
      <Navigation />
    </CartProvider>
  );
}

export default App;
