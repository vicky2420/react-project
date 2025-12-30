import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Cart from './components/Cart';
import Product from './components/Product';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Badge from 'react-bootstrap/Badge';
import { useState } from 'react';


function App() {

  const [cart, setCart] = useState([]); 

  const addToCart = (item) => {
  const found = cart.find(product => product.id === item.id);

  if (!found) {
    setCart([...cart, { ...item, quantity: 1 }]);
  } 
  else {
    setCart(cart.map(product =>
    product.id === item.id ? { ...product, quantity: product.quantity + 1 } : product));
  }};

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

   return (
    <BrowserRouter>
    <div className='navbar'>
      <div style={{height: "50px", width: "200px", color: "whitesmoke", lineHeight: '1.2', marginLeft: '50px'}}>
      <span style={{fontStyle: "oblique", fontWeight: 'bold', fontSize: '25px', fontFamily: 'Arial', marginLeft: '22px'}}>KGF</span>
      <p style={{color: 'whitesmoke'}}>Men's fashion!</p> 
      </div>
      
      <div className='nav-border'>
      <Link to="/"><button className='nav-link'>Home</button></Link><br />
      <Link to="/about"><button className='nav-link'>About</button></Link><br />
      <Link to="/product"><button className='nav-link'>Products {" "}</button></Link><br />
      <Link to="/contact"><button  className='nav-link'>Contact</button></Link><br />
      <Link to="/cart" style={{display: 'none'}}><button>Cart ({cart.length}) </button></Link>
      </div>

      <button className='cart' style={{marginRight: "60px", color: "black", backgroundColor: "lightgrey", padding: "10px 20px", borderRadius: "20px"}}>
      <Link to="/cart">Cart </Link> 
      <i className="bi bi-cart3"><Badge bg="secondary">{totalItems}</Badge></i>
      </button>
    </div>

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/product" element={<Product addToCart={addToCart} />}/>
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;

