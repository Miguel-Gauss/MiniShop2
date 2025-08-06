// src/pages/ProductDetails.tsx
import { useParams } from "react-router-dom"

const products = [
  {
    id: 1,
    name: 'Chaussures de sport',
    price: 29900,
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
    price: 39900,
    image: '../assets/images/montre1.jpeg',
    description: "Ne sortez plus votre téléphone de votre poche répondez à un appel, envoyer un message, etc depuis votre montre connectée."
  },
  {
    id: 4,
    name: 'Lunettes de soleil',
    price: 9900,
    image: '../assets/images/lunette2.jpeg',
     description: "Fini le soleil dans vos yeux avec des lunette de soleil à filtre ultra violer"
  },
];

export default function ProductDetails() {
  const { id } = useParams()

  const product = products.find((item) => item.id === Number(id))

  if (!product) {
    return <div>Produit introuvable.</div>
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h2>{product.name}</h2>
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "300px", borderRadius: "8px" }}
      />
      <p style={{ fontSize: "18px", marginTop: "1rem" }}>{product.description}</p>
      <p style={{ fontWeight: "bold", marginTop: "1rem" }}>
        Prix : {product.price.toFixed(2)} €
      </p>
      <button style={{ marginTop: "1rem", padding: "0.5rem 1rem", backgroundColor: "#333", color: "white", border: "none", borderRadius: "4px" }}>
        Ajouter au panier
      </button>
    </div>
  )
}
