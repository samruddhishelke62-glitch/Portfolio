import "./Hero.css";

function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-text">

        <h3>Hello, I'm</h3>

        <h1>Samruddhi Rajesh Shelke</h1>

        <h2>AI & Machine Learning Student</h2>

        <p>
          Passionate about Artificial Intelligence,
          Machine Learning, Web Development and building
          real-world solutions through technology.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn">
            View Projects
          </a>

          <a
  href="/resume.pdf"
  className="btn btn-outline"
  target="_blank"
  rel="noopener noreferrer"
>
  View Resume
</a>
        </div>

      </div>

      <div className="hero-image">
        <img src="/profile.jpg" alt="Samruddhi" />
      </div>

    </section>
  );
}

export default Hero;