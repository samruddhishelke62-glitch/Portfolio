import "./Projects.css";

function Projects() {

  const projects = [

    {
      title:"AI KYC Verification",
      desc:"AI based customer verification system using face recognition and OCR.",
      tech:"React, Python, OCR"
    },

    {
      title:"Breast Cancer Detection",
      desc:"Machine Learning model to predict breast cancer using medical datasets.",
      tech:"Python, ML"
    },

    {
      title:"Smart Weather Dashboard",
      desc:"Weather application with API integration and city search history.",
      tech:"React, API"
    }

  ];

  return (

    <section id="projects" className="projects">

      <h2 className="section-title">Projects</h2>

      <div className="project-grid">

        {projects.map((project,index)=>(

          <div className="project-card" key={index}>

            <h3>{project.title}</h3>

            <p>{project.desc}</p>

            <span>{project.tech}</span>

            <div className="project-buttons">

              <a href="#">GitHub</a>

              <a href="#">Live Demo</a>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;