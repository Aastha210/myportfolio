// //rafce
// import React from 'react'
// import '.App/.css'
// const App = () => {
//   return (
//     <div id='d1'>
//       <h1>App</h1>
//       <h2>Name: Aastha Srivastava</h2>
//       <h2>Branch: CSEAI</h2>
//     </div>
//   )
// }

// export default App
import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">
      
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">MyPortfolio</h1>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <h2>Hello, I'm</h2>
        <h1>Aastha Srivastava</h1>
        <p>Frontend Developer | Student | Tech Enthusiast</p>
        <button className="btn">Download Resume</button>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am a passionate developer with interest in web development,
          data analysis, and problem solving. I love building clean and
          user-friendly interfaces.
        </p>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="projects">
          <div className="card">
            <h3>Project 1</h3>
            <p>Short description of your project.</p>
          </div>

          <div className="card">
            <h3>Project 2</h3>
            <p>Short description of your project.</p>
          </div>

          <div className="card">
            <h3>Project 3</h3>
            <p>Short description of your project.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <h2>Contact Me</h2>
        <p>Email: aasthasrivastava210@gmail.com</p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Aastha Srivastava. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;