import React from "react";
import "./App.css";

function App() {
  return (
    <div>
      {/* NAVBAR */}
      <nav className="navbar">
        <h2>Samuel.dev</h2>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Projects</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* HERO SECTION */}
      <section className="hero">
        <h1>Hi, I'm Samuel 👋</h1>
        <p>Full Stack Developer | JavaScript | APIs | Real-Time Apps</p>
        <button>View My Work</button>
      </section>

      {/* ABOUT */}
      <section className="about">
        <h2>About Me</h2>
        <p>
          I am a passionate developer focused on building scalable web
          applications, APIs, and real-time systems.
        </p>
      </section>

      {/* SERVICES */}
      <section className="services">
        <h2>What I Do</h2>
        <div className="grid">
          <div className="card">Web Development</div>
          <div className="card">API Development</div>
          <div className="card">Real-Time Apps</div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects">
        <h2>Projects</h2>
        <div className="grid">
          <div className="card">
            <h3>Walkie Talkie App</h3>
            <p>Real-time communication using WebRTC</p>
          </div>

          <div className="card">
            <h3>Movie API</h3>
            <p>REST API for movie rentals</p>
          </div>

          <div className="card">
            <h3>KryptoniteApp</h3>
            <p>2FA authentication system</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact">
        <h2>Contact Me</h2>
        <p>Email: your@email.com</p>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2026 Samuel Nwafor</p>
      </footer>
    </div>
  );
}

export default App;