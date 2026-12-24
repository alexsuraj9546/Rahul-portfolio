import { motion } from "framer-motion";
import "./App.css";

// =========================
// PROJECTS
// =========================

const projects = [
  {
    number: "01",
    title: "Motion Graphic",
    category: "MOTION GRAPHICS",
    video: "/videos/Motion%20Graphic%20(1).mp4",
    youtube: "https://youtube.com/shorts/0Blt4ZicnI8?si=YoGEnMuYXJVFsIq-",
    description:
      "Creative motion graphics with dynamic animation, transitions and visual storytelling.",
  },

  {
    number: "02",
    title: "Motion Design",
    category: "MOTION DESIGN",
    video: "/videos/motion%20Graphic%20(2).mp4",
    youtube: "https://youtube.com/shorts/iozB1pCoEMI?si=mTcKSIQSvs9szAtM",
    description:
      "Smooth motion design and animated visuals created for engaging digital content.",
  },

  {
    number: "03",
    title: "Creative Animation",
    category: "MOTION GRAPHICS",
    video: "/videos/Motion%20Graphic%20(7).mp4",
    youtube: "https://youtube.com/shorts/hmcnJRpHGRg?si=tL1H7zklWIpDvvt0",
    description:
      "A creative animation project combining typography, movement and visual effects.",
  },

  {
    number: "04",
    title: "Visual Motion",
    category: "MOTION DESIGN",
    video: "/videos/Motion%20Graphic%20(8).mp4",
    youtube: "https://youtube.com/shorts/QWowN1gzzQU?si=kv7MRYPU6VBSjFHk",
    description:
      "Modern visual motion with clean transitions and engaging animation.",
  },

  {
    number: "05",
    title: "Dynamic Visuals",
    category: "VIDEO EDITING",
    video: "/videos/Motion%20Graphic%20(9).mp4",
    youtube: "https://youtube.com/shorts/loF4iMq_DxI?si=klp9LZqVkZ2PSiI1",
    description:
      "Dynamic editing and motion elements designed to maintain audience attention.",
  },

  {
    number: "06",
    title: "Creative Reel",
    category: "SHORT FORM",
    video: "/videos/Motion%20Graphic%20(10).mp4",
    youtube: "https://youtube.com/shorts/iozB1pCoEMI?si=ys-9bVo73iPWRsPm",
    description:
      "Short-form creative content combining editing, motion and visual effects.",
  },
  {
    number: "07",
    title: "Promotional Video",
    category: "VIDEO EDITING",
    video: "/videos/Motion%20Graphic%20(11).mp4",
    youtube: "#",
    description:
      "A promotional video project with engaging visuals and motion design.",
  }
];

// =========================
// SERVICES
// =========================

const services = [
  {
    number: "01",
    title: "Video Editing",
    text:
      "Reels, Shorts, YouTube videos, promotional videos and social media content.",
  },

  {
    number: "02",
    title: "Motion Design",
    text:
      "Kinetic typography, transitions, title animations and modern motion design.",
  },

  {
    number: "03",
    title: "Motion Graphics",
    text:
      "Animated graphics, visual effects and creative compositions for digital content.",
  },
];

// =========================
// SKILLS
// =========================

const skills = [
  "Adobe After Effects",
  "Adobe Premiere Pro",
  "Adobe Photoshop",
  "Motion Graphics",
  "Video Editing",
  "Kinetic Typography",
  "Visual Effects",
  "Short Form Content",
];

// =========================
// APP
// =========================

function App() {
  return (
    <div className="portfolio">

      {/* ================= NAVBAR ================= */}

      <motion.header
        className="navbar"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <a href="#home" className="logo">
          RAHUL<span>.</span>
        </a>

        <nav>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-contact">
          Let's Talk
        </a>
      </motion.header>

      {/* ================= HERO ================= */}

      <main id="home">
        <section className="hero">

          {/* HERO LEFT */}

          <div className="hero-left">
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              VIDEO EDITOR · MOTION DESIGNER · MOTION GRAPHICS
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              I create
              <br />
              <span>visual stories.</span>
            </motion.h1>

            <motion.p
              className="hero-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Hi, I'm <strong>Rahul Raj</strong>. I create engaging videos,
              motion graphics and animated visual experiences that help
              creators and brands stand out.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <a href="#work" className="button button-primary">
                Explore My Work
                <span>↗</span>
              </a>

              <a href="#contact" className="button button-outline">
                Let's Work Together
              </a>
            </motion.div>
          </div>

          {/* ================= PROFILE IMAGE ================= */}

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
          >
            <div className="visual-glow"></div>

            <div className="profile-card">

              <div className="profile-top">
                <span>CREATIVE</span>
                <span>RAHUL RAJ</span>
              </div>

              <div className="profile-image-wrapper">
                <img
                  src="/images/rahul.jpeg"
                  alt="Rahul Raj - Video Editor and Motion Designer"
                  className="profile-image"
                />

                <div className="profile-overlay"></div>

                <div className="profile-play">
                  ▶
                </div>
              </div>

              <div className="profile-bottom">
                <span>VIDEO EDITOR</span>
                <span>MOTION DESIGNER</span>
              </div>

            </div>
          </motion.div>
        </section>

        {/* ================= MARQUEE ================= */}

        <div className="marquee">
          <div className="marquee-track">
            VIDEO EDITING
            <span>✦</span>
            MOTION DESIGN
            <span>✦</span>
            MOTION GRAPHICS
            <span>✦</span>
            VISUAL STORYTELLING
            <span>✦</span>
            VIDEO EDITING
            <span>✦</span>
            MOTION DESIGN
            <span>✦</span>
            MOTION GRAPHICS
            <span>✦</span>
          </div>
        </div>

        {/* ================= WORK ================= */}

        <section id="work" className="section work-section">

          <motion.div
            className="section-heading"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <p className="eyebrow">
                SELECTED WORK
              </p>

              <h2>
                Things I've created.
              </h2>
            </div>

            <p className="heading-description">
              A collection of my video editing, motion design and creative
              visual projects.
            </p>
          </motion.div>

          {/* ================= VIDEO GRID ================= */}

          <div className="project-grid">

            {projects.map((project, index) => (
              <motion.a
                key={project.number}
                href={project.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card project-link"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
              >

                {/* PROJECT VIDEO */}

                <div className="project-video">

                  <video
                    src={project.video}
                    muted
                    loop
                    autoPlay
                    playsInline
                    preload="metadata"
                  />

                  <div className="video-dark-overlay"></div>

                  <div className="preview-number">
                    {project.number}
                  </div>

                  <div className="preview-play">
                    ▶
                  </div>

                  <span className="preview-label">
                    {project.category}
                  </span>

                </div>

                {/* PROJECT INFO */}

                <div className="project-info">

                  <div>
                    <p>
                      {project.category}
                    </p>

                    <h3>
                      {project.title}
                    </h3>
                  </div>

                  <span className="project-arrow">
                    ↗
                  </span>

                </div>

                {/* DESCRIPTION */}

                <p className="project-description">
                  {project.description}
                </p>

              </motion.a>
            ))}

          </div>
        </section>

        {/* ================= ABOUT ================= */}

        <section id="about" className="section about-section">

          <div className="about-number">
            02
          </div>

          <div className="about-content">

            <p className="eyebrow">
              ABOUT ME
            </p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Creative thinking
              <br />
              meets <span>motion.</span>
            </motion.h2>

            <div className="about-layout">

              {/* PROFILE PHOTO */}

              <div className="about-photo">
                <img
                  src="/images/rahul.jpeg"
                  alt="Rahul Raj"
                />
              </div>

              {/* ABOUT TEXT */}

              <div>
                <p className="about-description">
                  I am Rahul Raj, a Video Editor and Motion Designer
                  passionate about turning ideas into visually engaging
                  experiences.
                </p>

                <p className="about-description">
                  I specialize in video editing, motion graphics, animation,
                  kinetic typography and short-form content for social media.
                </p>

                <p className="about-description">
                  My goal is simple — create visuals that look great,
                  communicate clearly and keep the audience engaged.
                </p>
              </div>

            </div>

            {/* SKILLS */}

            <div className="skills">
              {skills.map((skill) => (
                <span key={skill}>
                  {skill}
                </span>
              ))}
            </div>

          </div>
        </section>

        {/* ================= SERVICES ================= */}

        <section
          id="services"
          className="section services-section"
        >

          <div className="section-heading">

            <div>
              <p className="eyebrow">
                WHAT I DO
              </p>

              <h2>
                My services.
              </h2>
            </div>

            <p className="heading-description">
              From raw footage to polished visual experiences.
            </p>

          </div>

          <div className="services-grid">

            {services.map((service, index) => (
              <motion.div
                className="service-card"
                key={service.number}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.1,
                }}
              >

                <span className="service-number">
                  {service.number}
                </span>

                <h3>
                  {service.title}
                </h3>

                <p>
                  {service.text}
                </p>

                <div className="service-arrow">
                  ↗
                </div>

              </motion.div>
            ))}

          </div>
        </section>

        {/* ================= PROCESS ================= */}

        <section className="process-section">

          <div className="process-inner">

            <p className="eyebrow">
              MY PROCESS
            </p>

            <h2>
              Idea.
              <span> Create.</span>
              <br />
              Deliver.
            </h2>

            <div className="process-grid">

              <div>
                <span>01</span>

                <h3>
                  Understand
                </h3>

                <p>
                  Understanding your idea, audience and creative direction.
                </p>
              </div>

              <div>
                <span>02</span>

                <h3>
                  Create
                </h3>

                <p>
                  Editing, animation, motion graphics and visual storytelling.
                </p>
              </div>

              <div>
                <span>03</span>

                <h3>
                  Deliver
                </h3>

                <p>
                  Polished content ready for your audience and platform.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* ================= CONTACT ================= */}

        <section
          id="contact"
          className="contact-section"
        >

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
          >

            <p className="eyebrow">
              HAVE A PROJECT?
            </p>

            <h2>
              Let's make
              <br />
              something <span>great.</span>
            </h2>

            <p className="contact-text">
              Have an idea, video project or brand that needs better visuals?
              Let's talk about it.
            </p>

            <div className="contact-buttons">

              <a
                href="mailto:workrajrahul@gmail.com"
                className="button button-primary"
              >
                Email Me
                <span>↗</span>
              </a>

              <a
                href="https://wa.me/917667299920"
                target="_blank"
                rel="noopener noreferrer"
                className="button button-outline"
              >
                WhatsApp
                <span>↗</span>
              </a>

            </div>

          </motion.div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}

      <footer>

        <div className="footer-top">

          <div>

            <a
              href="#home"
              className="footer-logo"
            >
              RAHUL<span>.</span>
            </a>

            <p>
              Video Editor · Motion Designer
              <br />
              Motion Graphics
            </p>

          </div>

          <div className="footer-links">

            <a href="#work">
              Work
            </a>

            <a href="#about">
              About
            </a>

            <a href="#services">
              Services
            </a>

            <a href="#contact">
              Contact
            </a>

          </div>

        </div>

        <div className="footer-bottom">

          <span>
            © 2026 Rahul Raj. All rights reserved.
          </span>

          <span>
            Designed & Built with creativity.
          </span>

        </div>

      </footer>

    </div>
  );
}

export default App;