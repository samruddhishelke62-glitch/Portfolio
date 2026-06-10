import "./Skills.css";

function Skills() {

  const skills = [
    "C",
    "C++",
    "Java",
    "Python",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Git",
    "GitHub",
    "Machine Learning",
    "Data Analysis"
  ];

  return (
    <section id="skills" className="skills">

      <h2 className="section-title">Skills</h2>

      <div className="skills-grid">

        {skills.map((skill,index)=>(
          <div key={index} className="skill-card">
            {skill}
          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;