import { useEffect, useState } from "react";
function App() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await fetch(
        "https://api.freeapi.app/api/v1/public/randomproducts"
      );
      const result = await res.json();

      setProducts(result.data.data);
    } catch (error) {
      console.log("Error fetching videos:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
  <div className="App">
    <h1>Product Listing</h1>

    <div className="video-grid">
      {products.map((product) => {
        return (
          <div key={product.id} className="card">
            <img
              src={product.images?.[0] || product.thumbnail}
              alt={product.name}
            />

            <h2>{product.brand}</h2>

            <h3>{product.title}</h3>

            <h3>{product.category}</h3>

            <p>{product.description}</p>
          </div>
        );
      })}
    </div>
  </div>
);
}

export default App;