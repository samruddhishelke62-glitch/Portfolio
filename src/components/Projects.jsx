import "./Projects.css";

function Projects() {

  const projects = [

    {
      title: "AI KYC Verification",
      desc: "AI based customer verification system using face recognition and OCR.",
      tech: "React, Python, OCR",
      github: "https://github.com/Rohit30526/byte-breakers.git"
    },

    {
      title: "Solar Energy Generation Prediction",
      desc: "To predict solar energy output using machine learning.",
      tech: "Python, ML",
      github: "https://github.com/YOUR_USERNAME/solar-energy"
    },

    {
      title: "Smart Weather Dashboard",
      desc: "Weather application with API integration and city search history.",
      tech: "React, API",
      github: "https://github.com/samruddhishelke62-glitch/weather-app.git"
    }

  ];

  return (

    <section id="projects" className="projects">

      <h2 className="section-title">Projects</h2>

      <div className="project-grid">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <h3>{project.title}</h3>

            <p>{project.desc}</p>

            <span>{project.tech}</span>

            <div className="project-buttons">

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;