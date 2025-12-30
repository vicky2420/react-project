import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Product({ addToCart }) {

  const cloth = [
    { id: 1, name: "Shirt", price: 999, brand: "Roadster", fabric: "Cotton blend for Men", quantity: 0, image: "https://i.pinimg.com/1200x/41/1a/e5/411ae5d9b24502c3271ee3c6b106f595.jpg" },
    { id: 2, name: "T-Shirt", price: 499, brand: "H & M", fabric: "Cotton", quantity: 0, image: "https://i.pinimg.com/1200x/74/07/43/740743b4edb3ff0386ea807b03ab2824.jpg" },
    { id: 3, name: "Pant", price: 1499, brand: "Peter England", fabric: "Rayon", quantity: 0, image: "https://i.pinimg.com/1200x/a5/41/4f/a5414f74f136318e3dd19450d17d82a9.jpg" },
    { id: 4, name: "Jacket", price: 1999, brand: "MAX", fabric: "Leather", quantity: 0, image: "https://i.pinimg.com/1200x/bf/77/6e/bf776e6b2dc0a507997349c19b29adb2.jpg" },
    { id: 1, name: "Shirt", price: 999, brand: "Roadster", fabric: "Cotton blend for Men", quantity: 0, image: "https://i.pinimg.com/1200x/41/1a/e5/411ae5d9b24502c3271ee3c6b106f595.jpg" },
    { id: 2, name: "T-Shirt", price: 499, brand: "H & M", fabric: "Cotton", quantity: 0, image: "https://i.pinimg.com/1200x/74/07/43/740743b4edb3ff0386ea807b03ab2824.jpg" },
    { id: 3, name: "Pant", price: 1499, brand: "Peter England", fabric: "Rayon", quantity: 0, image: "https://i.pinimg.com/1200x/a5/41/4f/a5414f74f136318e3dd19450d17d82a9.jpg" },
    { id: 4, name: "Jacket", price: 1999, brand: "MAX", fabric: "Leather", quantity: 0, image: "https://i.pinimg.com/1200x/bf/77/6e/bf776e6b2dc0a507997349c19b29adb2.jpg" },
    { id: 1, name: "Shirt", price: 999, brand: "Roadster", fabric: "Cotton blend for Men", quantity: 0, image: "https://i.pinimg.com/1200x/41/1a/e5/411ae5d9b24502c3271ee3c6b106f595.jpg" },
    { id: 2, name: "T-Shirt", price: 499, brand: "H & M", fabric: "Cotton", quantity: 0, image: "https://i.pinimg.com/1200x/74/07/43/740743b4edb3ff0386ea807b03ab2824.jpg" },
    { id: 3, name: "Pant", price: 1499, brand: "Peter England", fabric: "Rayon", quantity: 0, image: "https://i.pinimg.com/1200x/a5/41/4f/a5414f74f136318e3dd19450d17d82a9.jpg" },
    { id: 4, name: "Jacket", price: 1999, brand: "MAX", fabric: "Leather", quantity: 0, image: "https://i.pinimg.com/1200x/bf/77/6e/bf776e6b2dc0a507997349c19b29adb2.jpg" },
  ];

  return (
    <>
      <div style={{ backgroundColor: "lightgrey", textAlign: "center", padding: "60px" }}>
        <h1>Explore Our Products</h1>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "50px", padding: "30px", justifyContent: "center" }}>
        {cloth.map((item) => (
          <Card key={item.id} style={{ width: "20rem" }}>
            <Card.Img variant="top" src={item.image} />
            <Card.Body style={{height: '185px'}}>
              <Card.Title>{item.name}</Card.Title>
              <Card.Text>
                Brand: {item.brand}<br />
                Fabric: {item.fabric}<br />
                Price: ₹{item.price}
              </Card.Text>
              <Button style={{backgroundColor: 'grey'}}
               onClick={() => addToCart(item)}>Add to Cart</Button>
            </Card.Body>
          </Card>
        ))}
      </div>
    </>
  );
}

export default Product;
