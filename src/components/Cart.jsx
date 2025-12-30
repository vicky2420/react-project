function Cart({ cart, setCart }) {

  const increment = (id) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
  };

  const decrement = (id) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
        .filter(item => item.quantity > 0));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  return (
    <div style={{ backgroundColor: "lightgray", minHeight: "100vh", padding: 30 }}>
      <h2>My Cart</h2>

      {cart.length === 0 && <p> Your cart is empty </p>}

      {cart.length > 0 && (
        <div style={{ display: "flex", justifyContent: "space-evenly", padding: 10, fontWeight: "bold", borderBottom: "2px solid black", backgroundColor: "darkgray", margin: "30px 0 10px 0" }}>
          <span style={{ width: 80, textAlign: "center" }}>Product</span>
          <span>Name</span>
          <span>Price</span>
          <span>Quantity</span>
          <span>Remove</span>
          <span style={{ minWidth: 80, textAlign: "right" }}>Total Price</span>
      </div>
    )}

      {cart.map(product => (
        <div key={product.id}
          style={{ border: "1px solid #ccc", padding: 10, display: "flex", justifyContent: "space-evenly", alignItems: "center" }}>
          <img src={product.image} width="80" />
          <h5>{product.name}</h5>
          <p> ₹ {product.price}</p>

          <div>
            <button onClick={() => decrement(product.id)}> - </button>
            <span style={{ margin: "0 10px" }}>{product.quantity}</span>
            <button onClick={() => increment(product.id)}> + </button>
          </div>

          <button onClick={() => setCart(prevCart => 
            prevCart.filter(i => i.id !== product.id))}> Remove </button>

          <span style={{ fontWeight: "bold", minWidth: 80, textAlign: "right" }}>
             ₹ {product.price * product.quantity}
          </span>
        </div>
      ))}

      <h3 style={{textAlign: 'end', marginRight: 140}}>Grand Total: ₹{total}</h3>
    </div>
  );
}

export default Cart;

























      // <h3 style={{textAlign: 'end', marginRight: 140}}>Grand Total: ₹{total}</h3>
      // {/* <button disabled={!cart.length}>Checkout</button> */}