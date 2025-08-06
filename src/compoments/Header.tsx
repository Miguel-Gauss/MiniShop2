import { Link } from 'react-router-dom';
import './Header.css'; // On ajoutera ce fichier pour le style

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <Link to="/">MiniShop</Link>
      </div>

      <nav className="nav">
        <Link to="/">Accueil</Link>
        <Link to="/category">Catégories</Link>
      </nav>

      <div className="search-cart">
        <input type="text" placeholder="Rechercher..." className="search-input" />
        <Link to="/Cart" className="cart-icon">🛒</Link>
      </div>
    </header>
  );
};

export default Header;
