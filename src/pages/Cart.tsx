import './Cart.css'

const Cart = () => {
  // Simulation de 3 articles dans le panier
  const cartItems = [
    {
      id: 1,
      title: 'Produit 1',
      price: 19.99,
      image: '/images/product1.jpg',
      quantity: 1,
    },
    {
      id: 2,
      title: 'Produit 2',
      price: 29.99,
      image: '/images/product2.jpg',
      quantity: 2,
    },
    {
      id: 3,
      title: 'Produit 3',
      price: 49.99,
      image: '/images/product3.jpg',
      quantity: 1,
    },
  ]

  return (
    <div className="cart-container">
      <h2>Mon Panier</h2>
      {cartItems.length === 0 ? (
        <p>Votre panier est vide.</p>
      ) : (
        <div className="cart-items">
          {cartItems.map(item => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div className="item-details">
                <h3>{item.title}</h3>
                <p>Prix : {item.price.toFixed(2)} €</p>
                <p>Quantité : {item.quantity}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Cart
