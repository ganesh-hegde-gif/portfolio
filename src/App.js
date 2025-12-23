import './App.css';

function App() {
  return (
    <div className="container">
      {/* Hero Section */}
      <header className="hero">
        <h1>Ganesh Hegde</h1>
        <p>Frontend Developer | React</p>
        <div className="social">
          <a href="#">GitHub</a>
          <a href="#">LinkedIn</a>
          <a href="#">Mail</a>
        </div>
      </header>

      {/* About */}
      <section className="about">
        <h2>About Me</h2>
        <p>
          I am a passionate Frontend Developer skilled in HTML, CSS, JS, and React.
        </p>
      </section>

      {/* Skills */}
      <section className="skills">
        <h2>Skills</h2>
        <div className="skill-list">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
        </div>
      </section>

      {/* Projects */}
      <section className="projects">
        <h2>Projects</h2>
        <div className="project-list">
          <div className="project">
            <h3>Todo App</h3>
            <p>React + LocalStorage</p>
          </div>
          <div className="project">
            <h3>E-commerce UI</h3>
            <p>React + CSS</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="contact">
        <h2>Contact</h2>
        <form>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>
    </div>
  );
}

export default App;
