import React from "react";
import Image from "next/image";

function About() {
  return (
    <div style={{ padding: "40px", maxWidth: "900px", margin: "0 auto" }}>
      <h2 style={{ fontSize: "36px", color: "#2c3e50", marginBottom: "20px" }}>
        About Our App 📚
      </h2>
      <h2>Kaviya </h2>
      
      <div style={{ lineHeight: "1.8", fontSize: "16px", color: "#555" }}>
        <p style={{ marginBottom: "20px" }}>
          Welcome to our comprehensive web application! We are dedicated to providing you with 
          the best experience in managing products, accessing services, and staying organized.
        </p>
        
        <p style={{ marginBottom: "20px" }}>
          Our platform is built with modern technologies including Next.js and React, ensuring 
          fast performance and a seamless user experience. Whether you're browsing our product 
          catalog, submitting feedback, or managing your daily tasks, we've got you covered.
        </p>
        
        <h3 style={{ color: "#3498db", marginTop: "30px", marginBottom: "15px" }}>Our Mission</h3>
        <p style={{ marginBottom: "20px" }}>
          We are passionate about delivering quality products and services that make your life easier. 
          Our goal is to create intuitive tools that help you stay productive and connected.
        </p>
        
        <h3 style={{ color: "#3498db", marginTop: "30px", marginBottom: "15px" }}>What We Offer</h3>
        <ul style={{ marginLeft: "20px", marginBottom: "20px" }}>
          <li>Comprehensive product catalog with interactive features</li>
          <li>Service feedback system to improve our offerings</li>
          <li>User management and information display</li>
          <li>Task management with persistent storage</li>
        </ul>
        
        <p style={{ marginBottom: "20px" }}>
          Thank you for choosing our application. We're committed to continuous improvement 
          and value your feedback!
        </p>
      </div>
      
     
      
    </div>
  );
}
export default About;
