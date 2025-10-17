import React from "react";
import Image from "next/image";

function Home() {
  return (
    <div style={{ padding: "40px", textAlign: "center", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "48px", color: "#2c3e50", marginBottom: "20px" }}>
        Welcome to Our Application 🏡
      </h1>
      <p style={{ fontSize: "20px", color: "#555", lineHeight: "1.6", marginBottom: "30px" }}>
        Explore our comprehensive platform featuring products, services, user management, and productivity tools!
      </p>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "30px", marginTop: "40px" }}>
        <div style={{ padding: "20px", backgroundColor: "#f8f9fa", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "#3498db" }}>📦 Products</h3>
          <p>Browse and manage our product catalog</p>
        </div>
        
        <div style={{ padding: "20px", backgroundColor: "#f8f9fa", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "#e74c3c" }}>🛠 Services</h3>
          <p>Provide feedback on our services</p>
        </div>
        
        <div style={{ padding: "20px", backgroundColor: "#f8f9fa", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "#9b59b6" }}>👥 Users</h3>
          <p>Manage and view user information</p>
        </div>
        
        <div style={{ padding: "20px", backgroundColor: "#f8f9fa", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "#27ae60" }}>✅ Todo List</h3>
          <p>Track your tasks and stay organized</p>
        </div>
      </div>
      
     
    </div>
  );
}
export default Home;