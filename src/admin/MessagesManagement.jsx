
import { useEffect, useState } from "react";
import "./MessagesManagement.css";

const API = "https://fatima-portfolio-wine.vercel.app";

function MessagesManagement() {
  const token = localStorage.getItem("eloraToken");
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadMessages = async () => {
      try {
        const response = await fetch(`${API}/api/admin/messages`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await response.json();

        if (!response.ok) {
          setError(data.message || "Could not load messages.");
          return;
        }

        setMessages(data);
      } catch {
        setError("Cannot connect to the backend.");
      }
    };

    if (token) {
      loadMessages();
    }
  }, [token]);

  return (
    <section id="messages">
      <h2>Contact Messages</h2>

      {error && <p>{error}</p>}

      {messages.length === 0 && !error && (
        <p>No contact messages received yet.</p>
      )}

      {messages.map((message) => (
        <div key={message.id} className="message-card">
          <h3>{message.name}</h3>
          <p><strong>Email:</strong> {message.email}</p>
          <p><strong>Subject:</strong> {message.subject}</p>
          <p>{message.message}</p>
          <small>
            {message.created_at
              ? new Date(message.created_at).toLocaleString()
              : ""}
          </small>
        </div>
      ))}
    </section>
  );
}

export default MessagesManagement;
