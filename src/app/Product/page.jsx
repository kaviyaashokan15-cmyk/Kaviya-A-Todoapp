"use client";
import { useState } from "react";

function Product() {
  const initialProducts = [
    { id: 1, name: "Smart TV", image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop", count: 0 },
    { id: 2, name: "Camera", image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=300&fit=crop", count: 0 },
    { id: 3, name: "Phone", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop", count: 0 },
    { id: 4, name: "Laptop", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop", count: 0 }
  ];

  const [products, setProducts] = useState(initialProducts);

  const handleAdd = (id) => {
    setProducts(products.map(product => 
      product.id === id ? { ...product, count: product.count + 1 } : product
    ));
  };

  const handleRemove = (id) => {
    setProducts(products.map(product => 
      product.id === id && product.count > 0 
        ? { ...product, count: product.count - 1 } 
        : product
    ));
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1 style={{ color: "#2980b9", fontSize: "36px", marginBottom: "10px" }}>Our Products</h1>
      <p style={{ fontSize: "18px", color: "#333232ff", marginBottom: "30px" }}>
        Check out our amazing products! Add or remove items from your cart.
      </p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "30px",
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "20px"
      }}>
        {products.map((product) => (
          <div 
            key={product.id} 
            style={{ 
              textAlign: "center",
              padding: "20px",
              backgroundColor: "#f8f9fa",
              borderRadius: "15px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              transition: "transform 0.2s"
            }}
          >
            <img 
              src={product.image} 
              alt={product.name} 
              style={{ 
                width: "100%",
                height: "200px",
                borderRadius: "10px", 
                objectFit: "cover",
                marginBottom: "15px"
              }} 
            />
            <p style={{ 
              marginTop: "10px", 
              fontWeight: "bold", 
              fontSize: "20px",
              color: "#2c3e50"
            }}>
              {product.name}
            </p>
            
            <div style={{ 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center", 
              gap: "15px",
              marginTop: "15px"
            }}>
              <button
                onClick={() => handleRemove(product.id)}
                style={{
                  padding: "8px 20px",
                  backgroundColor: "#e74c3c",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "bold"
                }}
                disabled={product.count === 0}
              >
                Remove
              </button>
              
              <span style={{ 
                fontSize: "24px", 
                fontWeight: "bold",
                color: "#27ae60",
                minWidth: "40px"
              }}>
                {product.count}
              </span>
              
              <button
                onClick={() => handleAdd(product.id)}
                style={{
                  padding: "8px 20px",
                  backgroundColor: "#27ae60",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "bold"
                }}
              >
                Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;