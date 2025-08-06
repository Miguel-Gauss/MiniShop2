import { Link } from 'react-router-dom'
import './Home.css'

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

const products: Product[] = [
   {
    id: 1,
    name: 'Chaussures de sport',
    price: 15000,
    image: '../assets/images/Cho1.jpeg',
    description: "Chaussures confortables et stylées pour le sport quotidien."
  },
  {
    id: 2,
    name: 'Sac à dos élégant',
    price: 19900,
    image: '../assets/images/Sac1.jpeg',
    description: "Sac à dos élégan et stylées pour le  quotidien."
  },
  {
    id: 3,
    name: 'Montre connectée',
    price: 10000,
    image: '../assets/images/montre1.jpeg',
    description: "Ne sortez plus votre téléphone de votre poche répondez à un appel, envoyer un message, etc depuis votre montre connectée."
  },
  {
    id: 4,
    name: 'Lunettes de soleil',
    price: 5000,
    image: '../assets/images/lunette2.jpeg',
     description: "Fini le soleil dans vos yeux avec des lunette de soleil à filtre ultra violer"
  },
];

const Home = () => {
  return (
    <div className="home">
      <h1>Nos Produits</h1>
      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.price} FCFA</p>
            <Link to={`/product/${product.id}`} className="details-button">
              Voir détails
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
