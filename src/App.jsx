
import './App.css'

function SocialIcons() {
  return (
    <div className="social-links">
      <a
        href="https://www.linkedin.com/in/aditya-singh-b97a21261/"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        title="LinkedIn"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.3 10H5.7v8.3h2.6V10ZM7 5.8a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm11.3 7.7c0-2.5-1.3-3.7-3.1-3.7a2.7 2.7 0 0 0-2.4 1.3V10h-2.6v8.3h2.6v-4.1c0-1.1.2-2.2 1.6-2.2s1.4 1.3 1.4 2.2v4.1h2.6l-.1-4.8Z"/>
        </svg>
      </a>

      <a
        href="https://github.com/Dev-adi07"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
        title="GitHub"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .72 2.63.52 3.27.4.1-.73.4-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.55 0-1.23.44-2.23 1.16-3.02-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.69.11 2.98.73.79 1.16 1.79 1.16 3.02 0 4.31-2.63 5.26-5.14 5.54.41.36.76 1.03.76 2.08v3.09c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z"/>
        </svg>
      </a>

      <a
        href="mailto:aditya.singh0607@outlook.com"
        target="_blank"
        rel="noreferrer"
        aria-label="Outlook Email"
        title="Outlook Email"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M13 3h8v18h-8v-2h6V5h-6V3Z"/>
          <path fill="currentColor" d="M3 7.2 12 5v14l-9-2.2V7.2Zm4.4 2.1a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z"/>
          <path fill="currentColor" d="m13 8 7-3v14l-7-3V8Z" opacity=".7"/>
        </svg>
      </a>
    </div>
  )
}

function App() {
  return (
    <div className="portfolio">
         {/* Animated Cosmic Bubbles */}
      <div className="cosmic-bubbles" aria-hidden="true">
        <div className="cosmic-bubble-layer cosmic-blue" />
        <div className="cosmic-bubble-layer cosmic-gold" />
        <div className="cosmic-bubble-layer cosmic-silver" />
      </div>
      <nav className="navbar">
        <a href="#home" className="logo">Aditya<span>.</span></a>

        <div className="nav-links">
          <a href="#about"><span className="nav-dot"></span>About</a>
          <a href="#experience"><span className="nav-dot"></span>Experience</a>
          <a href="#projects"><span className="nav-dot"></span>Projects</a>
          <a href="#contact"><span className="nav-dot"></span>Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-photo">
          <img src={`${import.meta.env.BASE_URL}aditya.jpg`} alt="Aditya Singh" />
        </div>

        <div className="hero-content">
          <div className="hello-row">
            <span className="hello-bubble">
              <span className="hello-text">HELLO!</span>
              <i className="hello-ray ray-one"></i>
              <i className="hello-ray ray-two"></i>
              <i className="hello-ray ray-three"></i>
            </span>
            <span className="hello-im">, I'm</span>
          </div>

          <h1>
            Aditya Kumar <span className="name-highlight">Singh</span>
          </h1>

          <h2>Web Developer &amp; AI Automation</h2>
          <p className="description">
            Building skills through coding, creativity &amp; continuous learning in Software Development. 🚀
          </p>

          <div className="hero-buttons">
          <a href={`${import.meta.env.BASE_URL}ADITYA_CV-DEV.pdf`} className="btn gold-btn" target="_blank" rel="noreferrer">
              Download CV
            </a>
            <a href="#contact" className="btn outline-btn">
              Contact Info
            </a>
          </div>

          <SocialIcons />
        </div>
      </section>

      <section className="content-section" id="about">

        <div className="about-heading">
          <p className="section-label">Get To Know More</p>
          <h2>About Me</h2>
        </div>

        <div className="about-description">
          <p>
            I'm a Web Developer who loves creating websites and 
            exploring new technologies. I have completed my B.Tech in 2026,
            specialization with Electronics and Communication Engineering 
            and have a keen interest in Software Development and AI Automation.

          </p>

          <p>
            I have hands-on experience working on projects involving web
            development and machine learning, and I gained exposure to 
            Salesforce development and Cisco networking. I'm currently working on 
            improving my coding skills, building projects, and learning 
            new things every day to become a better developer.
          </p>
        </div>

        <div className="about-cards">

          {/* Learning - Book Icon */}
          <div className="about-card">
            <div className="about-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="9" r="6"/>
                <path d="m8.5 14-1.5 8 5-2.8 5 2.8-1.5-8"/>
                <path d="m12 5.5 1.1 2.1 2.4.4-1.75 1.7.4 2.4-2.15-1.15-2.15 1.15.4-2.4-1.75-1.7 2.4-.4z"/>
              </svg>
            </div>
            <h3>Learning</h3>
            <p></p>
            <span>Frontend &amp; Backend Developer</span>
          </div>

          {/* Education - Graduation Cap Icon */}
          <div className="about-card">
            <div className="about-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="m2 9 10-5 10 5-10 5L2 9Z"/>
                <path d="M6 11v5c3.5 3 8.5 3 12 0v-5"/>
                <path d="M22 9v6"/>
              </svg>
            </div>
            <h3>Education</h3>
            <p>B.Tech (2026 Batch)</p>
            <span>Electronics and Communication Engineering</span>
          </div>

        </div>
      </section>



      <section className="content-section" id="experience">
        <p className="section-label">Explore My</p>
        <h2>Experience &amp; Learning</h2>

        <div className="experience-card-grid">

          {/* Card 1 - Web Development */}
          <div className="experience-card">
            <h3>Web Development</h3>

            <div className="experience-skill-list">
              {["HTML", "CSS", "SASS", "JavaScript", "ReactJS", "Material UI"].map((skill) => (
                <div className="experience-skill" key={skill}>
                  <span className="skill-check">✓</span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2 - Programming & ML */}
          <div className="experience-card">
            <h3>Programming &amp; ML</h3>

            <div className="experience-skill-list">
              {[
                "Programming",
                "Machine Learning",
                "Flask",
                "Intrusion Detection",
                "Network Security",
                "Web Application"
              ].map((skill) => (
                <div className="experience-skill" key={skill}>
                  <span className="skill-check">✓</span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3 - Salesforce & Other Tools */}
          <div className="experience-card">
            <h3>Salesforce &amp; Other Tools</h3>

            <div className="experience-skill-list">
              {[
                "Salesforce",
                "CRM Customization",
                "Reports & Dashboards",
                "CCNA Networking",
                "Routing & Switching",
                "Git"
              ].map((skill) => (
                <div className="experience-skill" key={skill}>
                  <span className="skill-check">✓</span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>



  
<section id="projects" className="content-section projects-section">
  <p className="section-subtitle">WHAT I'VE BUILT</p>
  <h2 className="section-title">Projects</h2>

  <div className="projects-grid">

    {/* IDS Web App */}
    <article className="project-card">
      <div className="project-image">
      <img src={`${import.meta.env.BASE_URL}ids-web-app.png`} alt="IDS Web App preview" />
      </div>
      <div className="project-info">
        <h3>IDS Web App</h3>
        <p>Machine learning-based network intrusion detection system with a Flask web application.</p>
        <div className="project-buttons">
          <a href="https://github.com/Dev-adi07/IDS_WEB_APP" target="_blank" rel="noreferrer" className="github-btn">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.16 1.78 1.16 3 0 4.3-2.62 5.25-5.11 5.52.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>
            GitHub
          </a>
          <a href="https://ids-web-app-eqx0.onrender.com/" target="_blank" rel="noreferrer" className="demo-btn">
            🚀 Live Demo
          </a>
        </div>
      </div>
    </article>


    {/* Portfolio */}
    <article className="project-card">
      <div className="project-image">
       <img src={`${import.meta.env.BASE_URL}aditya.jpg.png`} alt="aditya.jpg.png preview" /> 
      </div>
      <div className="project-info">
        <h3>Portfolio</h3>
        <p>A personal portfolio showcasing my skills, projects and development journey.</p>
        <div className="project-buttons">
          <a href="https://github.com/Dev-adi07" target="_blank" rel="noreferrer" className="github-btn">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.16 1.78 1.16 3 0 4.3-2.62 5.25-5.11 5.52.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>
            GitHub
          </a>
          <button type="button" className="demo-btn demo-pending" title="Live demo will be available after hosting">
           🚀 Live Demo
          </button>
        </div>
      </div>
    </article>

    {/* Personal AI Voice Assistant */}
    <article className="project-card">
      <div className="project-image">
<img src={`${import.meta.env.BASE_URL}ai-voice-assistant.png`} alt="Alexa style AI voice assistant preview" />      </div>
      <div className="project-info">
        <h3>Personal AI Voice Assistant</h3>
        <p>A voice-based personal assistant designed to understand commands and perform useful tasks.</p>
        <div className="project-buttons">
          <a href="https://github.com/Dev-adi07/Personal-AI-Voice-Assistant" target="_blank" rel="noreferrer" className="github-btn">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.16 1.78 1.16 3 0 4.3-2.62 5.25-5.11 5.52.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>
            GitHub
          </a>
        </div>
      </div>
    </article>


    {/* The Perfect Guess */}
    <article className="project-card">
      <div className="project-image">
     <img src={`${import.meta.env.BASE_URL}perfect-guess.png`} alt="The Perfect Guess preview" /> </div>
      <div className="project-info">
        <h3>The Perfect Guess</h3>
        <p>A Python number guessing game with random numbers and helpful hints.</p>
        <div className="project-buttons">
          <a href="https://github.com/Dev-adi07/The-Perfect-Guess" target="_blank" rel="noreferrer" className="github-btn">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.16 1.78 1.16 3 0 4.3-2.62 5.25-5.11 5.52.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>
            GitHub
          </a>
        </div>
      </div>
    </article>


    {/* Snake Water Gun Game */}
    <article className="project-card">
      <div className="project-image">
<img src={`${import.meta.env.BASE_URL}snake-water-gun.png`} alt="Snake Water Gun Game preview" />      </div>
      <div className="project-info">
        <h3>Snake Water Gun Game</h3>
        <p>A simple interactive Python game where the player competes against the computer.</p>
        <div className="project-buttons">
          <a href="https://github.com/Dev-adi07/Snake-Water-Gun-Game" target="_blank" rel="noreferrer" className="github-btn">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.16 1.78 1.16 3 0 4.3-2.62 5.25-5.11 5.52.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>
            GitHub
          </a>
        </div>
      </div>
    </article>


    {/* Salesforce Developer */}

<article className="project-card">
  <div className="project-image">
    <img src={`${import.meta.env.BASE_URL}salesforce-developer.png`} alt="Salesforce Developer preview" />
      alt="Salesforce Developer preview"
  
  </div>

  <div className="project-info">
    <h3>Salesforce Developer</h3>

    <div className="project-buttons">
      <a
      className="github-btn"
        href="https://www.linkedin.com/in/aditya-singh-b97a21261/overlay/2636570465/skill-associations-details/?associationType=position"
      target="_blank"
        rel="noreferrer"
      >
        LinkedIn
      </a>

      <a
        className="demo-btn"
        href="https://www.salesforce.com/trailblazer/adityakumarsingh0ig8fwjcez6m"
        target="_blank"
        rel="noreferrer"
      >
        🚀 Live Demo
      </a>
    </div>
  </div>
</article>


  </div>
</section>



<section id="contact" className="contact-section">

  <div className="contact-heading">
    <p>Get in Touch</p>
    <h1>Contact Me</h1>
  </div>




{/* Email and Phone */}
<div className="contact-box contact-details">

  <a
    href="mailto:singhadityakumar596@gmail.com"
    className="contact-link"
  >
    <span className="social-icon-circle">
      <svg viewBox="0 0 24 24" width="17" height="17" fill="white">
        <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 8L4 7v10h16V7l-8 6zm0-2 7-5H5l7 5z"/>
      </svg>
    </span>
    <span>singhadityakumar596@gmail.com</span>
  </a>

  <a
    href="tel:+919546419504"
    className="contact-link"
  >
    <span className="social-icon-circle">
      <svg viewBox="0 0 24 24" width="17" height="17" fill="white">
        <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.56 3.57.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.19 2.45.56 3.57a1 1 0 0 1-.25 1.02l-2.19 2.2z"/>
      </svg>
    </span>
    <span>+91 9546419504</span>
  </a>

</div>




 

  {/* Social Media Links */}

<div className="contact-box social-contact">
  <a
    href="https://www.linkedin.com/in/aditya-singh-b97a21261/"
    target="_blank"
    rel="noreferrer"
    className="contact-link"
  >
    <span className="social-icon-circle">
      <img
  src="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6/svgs/brands/linkedin-in.svg"
  alt="LinkedIn"
/>
    </span>
    <span>LinkedIn</span>
  </a>

  <a
    href="https://github.com/Dev-adi07"
    target="_blank"
    rel="noreferrer"
    className="contact-link"
  >
    <span className="social-icon-circle">
      <img src="https://cdn.simpleicons.org/github/FFFFFF" alt="GitHub" />
    </span>
    <span>GitHub</span>
  </a>

  <a
    href="https://x.com/BISHUrajput20"
    target="_blank"
    rel="noreferrer"
    className="contact-link"
  >
    <span className="social-icon-circle">
      <img src="https://cdn.simpleicons.org/x/FFFFFF" alt="Twitter" />
    </span>
    <span>Twitter</span>
  </a>

  <a
    href="https://www.instagram.com/aditya_mahror_27?lqvp=a2Fsbm92NDhmZXdy"
    target="_blank"
    rel="noreferrer"
    className="contact-link"
  >
    <span className="social-icon-circle">
      <img src="https://cdn.simpleicons.org/instagram/FFFFFF" alt="Instagram" />
    </span>
    <span>Instagram</span>
  </a>

  <a
    href="https://wa.me/919546419504"
    target="_blank"
    rel="noreferrer"
    className="contact-link"
  >
    <span className="social-icon-circle">
      <img src="https://cdn.simpleicons.org/whatsapp/FFFFFF" alt="WhatsApp" />
    </span>
    <span>WhatsApp</span>
  </a>

  <a
    href="https://t.me/+919546419504"
    target="_blank"
    rel="noreferrer"
    className="contact-link"
  >
    <span className="social-icon-circle">
      <img
  src="https://cdn.simpleicons.org/telegram/26A5E4"
  alt="Telegram"
/>
    </span>
    <span>Telegram</span>
  </a>
</div>


</section>





<footer className="portfolio-footer">

  <div className="footer-name">
    ADIYTA KUMAR SINGH
  </div>

  <nav className="footer-nav">
    <a href="#home">Home</a>
    <a href="#about">About</a>
    <a href="#experience">Experience</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </nav>

  <p className="footer-copyright">
    Copyright © 2026 Aditya Kumar Singh. Built with React.
  </p>

</footer>

    </div>
  );
}

export default App;