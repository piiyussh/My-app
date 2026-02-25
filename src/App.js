import React, { useEffect } from "react";
import "./App.css";

function App() {

  useEffect(() => {
    const sections = [
      document.getElementById("home"),
      document.getElementById("about"),
      document.getElementById("services"),
      document.getElementById("contact"),
      document.getElementById("footer")
    ];

    sections.forEach((section, index) => {
      setTimeout(() => {
        section.classList.add("show");
      }, index * 800);
    });

  }, []);

  const showMessage = () => {
    alert("Welcome to MySchool 🚀");
  };

  const submitForm = () => {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    if (name === "" || email === "") {
      alert("Please fill all fields!");
    } else {
      alert("Form Submitted Successfully ✅");
    }
  };

  return (
    <>
      <nav className="navbar">
        <h2>MySchool</h2>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section id="home" className="hero">
        <div className="hero-text">
          <h1>Welcome To Our School</h1>
          <p>Quality Education For Bright Future</p>
          <button onClick={showMessage}>Explore Now</button>
        </div>
        <img
          src="https://images.unsplash.com/photo-1509062522246-3755977927d7"
          alt="School"
        />
      </section>

      <section id="about" className="glass-section">
        <h2>About Us</h2>
        <p>
          We provide modern education with experienced teachers and smart classrooms.
        </p>
      </section>

      <section id="services" className="glass-section">
        <h2>Our Services</h2>
        <div className="cards">
          <div className="card">
            <h3>Smart Classes</h3>
            <p>Digital classrooms with modern technology.</p>
          </div>
          <div className="card">
            <h3>Sports</h3>
            <p>Indoor and outdoor sports facilities available.</p>
          </div>
          <div className="card">
            <h3>Library</h3>
            <p>Large collection of books and study material.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="glass-section contact">
        <h2>Contact Us</h2>
        <input type="text" id="name" placeholder="Your Name" /><br />
        <input type="email" id="email" placeholder="Your Email" /><br />
        <textarea id="message" placeholder="Your Message"></textarea><br />
        <button onClick={submitForm}>Submit</button>
      </section>

      <footer id="footer" className="footer">
        <p>© 2026 MySchool | All Rights Reserved</p>
      </footer>
    </>
  );
}

export default App;