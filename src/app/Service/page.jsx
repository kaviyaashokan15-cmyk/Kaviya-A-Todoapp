"use client";
import { useState } from "react";

function Service() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    rating: "5",
    feedback: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Feedback submitted:", formData);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        service: "",
        rating: "5",
        feedback: ""
      });
    }, 3000);
  };

  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "0 auto" }}>
      <h2 style={{ fontSize: "36px", color: "#2c3e50", textAlign: "center", marginBottom: "10px" }}>
        Service Feedback 🛠️
      </h2>
      <p style={{ textAlign: "center", color: "#555", marginBottom: "30px", fontSize: "16px" }}>
        We offer a variety of quality services to meet your needs. Please share your feedback!
      </p>

      {submitted ? (
        <div style={{
          padding: "30px",
          backgroundColor: "#d4edda",
          border: "2px solid #28a745",
          borderRadius: "10px",
          textAlign: "center",
          fontSize: "18px",
          color: "#155724"
        }}>
          ✅ Thank you for your feedback! We appreciate your input.
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{
          backgroundColor: "#f8f9fa",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
        }}>
          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold", color: "#2c3e50" }}>
              Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "5px",
                border: "1px solid #ddd",
                fontSize: "16px",
                boxSizing: "border-box"
              }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold", color: "#2c3e50" }}>
              Email *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "5px",
                border: "1px solid #ddd",
                fontSize: "16px",
                boxSizing: "border-box"
              }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold", color: "#2c3e50" }}>
              Service Type *
            </label>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "5px",
                border: "1px solid #ddd",
                fontSize: "16px",
                boxSizing: "border-box"
              }}
            >
              <option value="">Select a service</option>
              <option value="web-development">Web Development</option>
              <option value="mobile-app">Mobile App</option>
              <option value="consulting">Consulting</option>
              <option value="support">Technical Support</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold", color: "#2c3e50" }}>
              Rating: {formData.rating}/5 ⭐
            </label>
            <input
              type="range"
              name="rating"
              min="1"
              max="5"
              value={formData.rating}
              onChange={handleChange}
              style={{
                width: "100%"
              }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold", color: "#2c3e50" }}>
              Feedback *
            </label>
            <textarea
              name="feedback"
              value={formData.feedback}
              onChange={handleChange}
              required
              rows="5"
              placeholder="Please share your experience with our service..."
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "5px",
                border: "1px solid #ddd",
                fontSize: "16px",
                boxSizing: "border-box",
                resize: "vertical"
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "15px",
              backgroundColor: "#3498db",
              color: "white",
              border: "none",
              borderRadius: "5px",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            Submit Feedback
          </button>
        </form>
      )}

      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScBWltcpKZvOqaozViTzYmlMHSxJLlAa4H_g&s"
          alt="Service"
          style={{ width: "100%", maxWidth: "500px", height: "auto", borderRadius: "10px" }}
        />
      </div>
    </div>
  );
}
export default Service;