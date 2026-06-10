import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">

      <div className="contact-box">

        <h2>Let's Connect</h2>

        <p>
          I'm always open to discussing projects,
          internships, collaborations, and new opportunities.
        </p>

        <div className="contact-links">

          <a href="samruddhishelke62@gmail.com">
    Gmail : samruddhishelke62@gmail.com
  </a>

          <a
            href="https://www.linkedin.com/in/samruddhi-shelke-965915391?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/samruddhishelke62-glitch"
            target="_blank"
            rel="noreferrer"
          >
             GitHub
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
             Resume
          </a>

        </div>

      </div>

    </section>
  );
}

export default Contact;