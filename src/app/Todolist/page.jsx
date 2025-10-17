"use client";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, removeTask } from "../../../Redux/Slicetodolist";

function Todolist() {
  const [input, setInput] = useState("");
  const tasks = useSelector((state) => state.todo.tasks);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!input.trim()) return;
    dispatch(addTask(input.trim()));
    setInput("");
  };

  const handleRemove = (index) => {
    dispatch(removeTask(index));
  };

  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "0 auto" }}>
      <h2 style={{ fontSize: "36px", color: "#2c3e50", textAlign: "center", marginBottom: "20px" }}>
        To-Do List ✅
      </h2>
      
      <div style={{
        display: "flex",
        gap: "10px",
        marginBottom: "30px",
        justifyContent: "center"
      }}>
        <input
          type="text"
          value={input}
          placeholder="Enter your task..."
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
          style={{
            flex: 1,
            maxWidth: "500px",
            padding: "15px",
            borderRadius: "8px",
            border: "2px solid #ddd",
            fontSize: "16px",
            boxSizing: "border-box"
          }}
        />
        <button
          onClick={handleAdd}
          style={{ 
            padding: "15px 30px",
            color: "white", 
            backgroundColor: "#27ae60",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 4px 8px rgba(0,0,0,0.2)"
          }}
        >
          Add Task
        </button>
      </div>

      {tasks.length === 0 ? (
        <p style={{ textAlign: "center", color: "#999", fontSize: "18px" }}>
          No tasks yet. Add one to get started!
        </p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {tasks.map((task, index) => (
            <li 
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "15px 20px",
                marginBottom: "10px",
                backgroundColor: "#f8f9fa",
                borderRadius: "8px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
              }}
            >
              <span style={{ fontSize: "16px", color: "#2c3e50" }}>
                {task.text}
              </span>
              <button
                onClick={() => handleRemove(index)}
                style={{
                  padding: "8px 20px",
                  backgroundColor: "#e74c3c",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <div style={{ 
        marginTop: "30px", 
        textAlign: "center",
        padding: "15px",
        backgroundColor: "#e8f4f8",
        borderRadius: "8px"
      }}>
        <p style={{ fontSize: "18px", color: "#2c3e50", margin: 0 }}>
          Total Tasks: <strong>{tasks.length}</strong>
        </p>
      </div>
    </div>
  );
}

export default Todolist;