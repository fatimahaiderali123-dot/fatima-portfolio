
import { useState } from "react";
import "./Contact.css";

const API = "https://fatima-portfolio-6k1o.vercel.app";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const response = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus(data.message || "Could not send your message.");
        return;
      }

      setStatus(data.message);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
    } catch {
      setStatus("Cannot connect to the server. Please try again.");
    }
  };

  return (
    <section className="contact-section">
      <div className="contact-heading">
        <p>LET'S CONNECT</p>
        <h1>Get In <span>Touch</span></h1>
        <p>
          Have a project idea or an opportunity?
          I would love to hear from you.
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Let's talk about your ideas.</h2>

          <p>
            Feel free to contact me for collaborations,
            projects, or professional opportunities.
          </p>

          <div className="contact-detail">
            <span>EMAIL</span>
            <p><p>fatimahaiderali123@gmail.com</p></p>
          </div>

          <div className="contact-detail">
            <span>LOCATION</span>
            <p><p>Alamdar Road, Quetta, Pakistan</p></p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Your Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Subject</label>
          <input
            type="text"
            name="subject"
            placeholder="Enter subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <label>Your Message</label>
          <textarea
            rows="5"
            name="message"
            placeholder="Write your message..."
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">Send Message</button>

          {status && <p>{status}</p>}
        </form>
      </div>
    </section>
  );
}

export default Contact;
