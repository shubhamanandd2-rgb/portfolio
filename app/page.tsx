import Image from "next/image";
import ExperienceEnhancements from "@/components/experience-enhancements";
import WelcomeScreen from "@/components/welcome-screen";

const portfolioSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "#shubham-anand",
      name: "Shubham Anand",
      jobTitle: "UI/UX Designer | Junior Product Designer",
      email: "shubhamanandd2@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Patna",
        addressRegion: "Bihar",
        addressCountry: "IN",
      },
      sameAs: [
        "https://www.linkedin.com/in/shubham-anand-8481b7251/",
        "https://www.instagram.com/shubhamanand28/",
        "https://www.behance.net/shubhamanand7",
      ],
    },
    {
      "@type": "WebSite",
      name: "Shubham Anand — Portfolio",
      description: "Personal portfolio of UI/UX and junior product designer Shubham Anand.",
      inLanguage: "en-IN",
      publisher: { "@id": "#shubham-anand" },
    },
  ],
};

const projects = [
  {
    id: "fieldzen",
    number: "01",
    title: "Fieldzen",
    caseStudy: "/files/Fieldzen-Case-Study.pdf",
    category: "B2B SaaS product concept",
    tone: "fieldzen",
    descriptor: "Make the moving parts make sense.",
    detail:
      "A self-initiated field-service operations concept for electronics repair and service businesses. The exploration looks at how service jobs, technicians, customers and day-to-day operations can fit into one clearer workflow.",
    focus: ["Job management", "Technician coordination", "Completion evidence", "Invoicing"],
    process: "Product thinking, workflow exploration, feature priorities and interface concepts.",
  },
  {
    id: "linkedin",
    number: "02",
    title: "LinkedIn",
    caseStudy: "/files/LinkedIn-Case-Study.pdf",
    category: "Independent UX case study",
    tone: "linkedin",
    descriptor: "A clearer path through career moments.",
    detail:
      "An independent UX audit and redesign study exploring profile guidance, recruiter credibility and job application status clarity.",
    focus: ["Profile guidance", "Recruiter credibility", "Application status"],
    process: "UX research, competitive review, wireframes and interface redesign concepts.",
  },
  {
    id: "phonepe",
    number: "03",
    title: "PhonePe",
    caseStudy: "/files/PhonePe-Case-Study.pdf",
    category: "Independent UX case study",
    tone: "phonepe",
    descriptor: "Less uncertainty around a payment.",
    detail:
      "An independent study of common payment interactions, looking at payment history, feedback for pending transactions, support discovery and error recovery.",
    focus: ["Payment history", "Pending feedback", "Support discovery", "Error recovery"],
    process: "Usability analysis and interface concepts for making everyday payment tasks easier to understand.",
  },
];

export default function Home() {
  return (
    <>
      <WelcomeScreen />
      <ExperienceEnhancements />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }} />
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Shubham Anand, back to top">
          Shubham Anand<span className="wordmark-dot">.</span>
        </a>
        <details className="mobile-menu">
          <summary aria-label="Toggle navigation"><span></span><span></span></summary>
          <nav aria-label="Main navigation" className="mobile-nav">
            <a href="#about">About</a><a href="#work">Work</a><a href="#approach">Approach</a><a href="#toolbox">Toolbox</a><a href="#contact">Contact</a>
          </nav>
        </details>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">About</a><a href="#work">Work</a><a href="#approach">Approach</a><a href="#toolbox">Toolbox</a>
        </nav>
        <a className="header-contact" href="#contact">Let&apos;s talk <span aria-hidden="true">↗</span></a>
      </header>

      <main id="top">
        <section className="hero section-shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-kicker"><span className="eyebrow-mark"></span> Personal portfolio <span className="eyebrow-slash">/</span> Patna, India</p>
            <h1 id="hero-title" className="hero-title">
              <span className="title-mask"><span className="hero-title-line">Shubham</span></span>
              <span className="title-mask title-second"><span className="hero-title-line">Anand<span className="period">.</span></span></span>
            </h1>
            <div className="hero-bottom">
              <p className="hero-role">UI/UX designer <span>+</span><br />junior product designer</p>
              <p className="hero-deck">Applied art roots. A visual-first approach to digital products. I make complex things easier to understand.</p>
            </div>
            <div className="hero-actions">
              <a className="button button-green" href="#work" data-cursor="Explore">Explore selected work <span aria-hidden="true">↘</span></a>
              <a className="text-link" href="/files/Shubham-Anand-CV.pdf" target="_blank" rel="noreferrer">View résumé <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-orbit orbit-one" aria-hidden="true"></div>
            <div className="hero-orbit orbit-two" aria-hidden="true"></div>
            <div className="hero-photo-frame hero-portrait">
              <Image src="/images/shubham-headshot.webp" alt="Shubham Anand wearing a dark suit and glasses" width={1085} height={1449} priority sizes="(max-width: 800px) 72vw, 36vw" />
              <span className="photo-index">SA / 01</span>
            </div>
            <div className="hero-note"><span className="note-star">✳</span><span>Design is<br />a way of seeing.</span></div>
            <p className="photo-caption">A visual thinker, building clearer digital experiences.</p>
            <div className="side-annotation" aria-hidden="true">A little art-school<br />in every interface</div>
          </div>
          <div className="hero-footerline"><span>UI / UX · PRODUCT · VISUALS</span><span className="scroll-cue"><i></i> Scroll to explore</span><span>01 — 07</span></div>
        </section>

        <section className="about section-shell paper-section" id="about" aria-labelledby="about-title">
          <div className="section-heading" data-reveal>
            <p className="eyebrow"><span className="section-number">01</span> The person behind the pixels</p>
            <span className="heading-line"></span><span className="tiny-label">a short introduction</span>
          </div>
          <div className="about-layout">
            <div className="about-photo-wrap" data-reveal>
              <Image className="about-photo" src="/images/shubham-window.webp" alt="Shubham Anand in a thoughtful moment beside a window" width={959} height={1280} sizes="(max-width: 800px) 72vw, 31vw" />
              <div className="photo-tag">The person<br />behind the pixels <span>↗</span></div>
              <span className="photo-vertical-note">PATNA · BIHAR · INDIA</span>
            </div>
            <div className="about-copy" data-reveal>
              <h2 id="about-title">Art school taught me to <em>look closer.</em></h2>
              <p>My route into digital design began with Applied Art. It gave me a foundation in composition, typography and visual communication — and a habit of asking what a piece of design needs to say.</p>
              <p>Freelance graphic design and video work brought that thinking into digital content. Now I&apos;m building on it through UI/UX: understanding the problem, shaping the flow, then making the interface feel clear and considered.</p>
              <div className="about-facts">
                <div><span>01 / BASE</span><strong>Patna, Bihar</strong></div>
                <div><span>02 / STUDIED</span><strong>BFA, Applied Art</strong></div>
                <div><span>03 / FOCUS</span><strong>UI/UX + product</strong></div>
              </div>
              <div className="experience-notes" aria-label="Experience and education">
                <div><span>EXPERIENCE / 01</span><p><strong>UI/UX Design Intern</strong> · Jarurat Care Foundation<br />Webpage design and user-facing interface problems.</p></div>
                <div><span>EXPERIENCE / 02</span><p><strong>Freelance Designer + Video Editor</strong> · Independent projects<br />Visual work for Sunraybee, Peepoye, BNFTV and Loop Health.</p></div>
                <div><span>EDUCATION / 03</span><p><strong>BFA, Applied Art</strong> · College of Arts and Crafts, Patna<br />2022–2026</p></div>
              </div>
              <a className="text-link text-link-dark" href="#approach">How I think about design <span aria-hidden="true">↘</span></a>
            </div>
          </div>
          <div className="about-quote" data-reveal><span>“</span><p>Good design should help people understand what to do, why it matters, and how to move forward.</p><small>A working principle</small></div>
        </section>

        <section className="work section-shell" id="work" aria-labelledby="work-title">
          <div className="section-heading" data-reveal>
            <p className="eyebrow"><span className="section-number">02</span> The creative archive</p>
            <span className="heading-line"></span><span className="tiny-label">selected studies & concepts</span>
          </div>
          <div className="work-intro" data-reveal>
            <h2 id="work-title">Ideas, made <em>clear.</em></h2>
            <p>Three explorations in making everyday digital experiences easier to follow. Open a case note for the project context and scope.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className={`project-card project-${project.tone}`} id={project.id} key={project.id} data-reveal>
                <div className={`project-cover cover-${project.tone}`} aria-hidden={!project.caseStudy}>
                  {project.id === "fieldzen" && <><span className="cover-index">FIELD NOTES / 01</span><div className="fieldzen-word">Field<span>zen</span></div><div className="fieldzen-path"><i></i><i></i><i></i><b>JOB</b><b>TEAM</b><b>DONE</b></div><span className="cover-scribble">work in<br />motion ↗</span></>}
                  {project.id === "linkedin" && <><span className="cover-index">UX AUDIT / 02</span><div className="linkedin-ring"><span>PROFILE</span><span>TRUST</span><span>STATUS</span></div><div className="cover-stamp">LINKED<br />IN / OUT</div><span className="cover-scribble">make the<br />next step clear</span></>}
                  {project.id === "phonepe" && <><span className="cover-index">PAYMENT STUDY / 03</span><div className="phonepe-sun"><span>PAYMENT<br />IN MOTION</span></div><div className="payment-lines"><i></i><i></i><i></i></div><span className="cover-scribble">clear status.<br />calm mind.</span></>}{project.caseStudy && <a className="project-cover-link" href={project.caseStudy} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${project.title} case study PDF in a new tab`}></a>}
                </div>
                <div className="project-meta"><span>{project.category}</span><span>{project.number} / 03</span></div>
                <h3>{project.caseStudy ? <a className="project-title-link" href={project.caseStudy} target="_blank" rel="noopener noreferrer">{project.title} <span aria-hidden="true">↗</span></a> : project.title}</h3>
                <p className="project-descriptor">{project.descriptor}</p>
                <details className="case-note">
                  <summary><span>Open case note</span><span className="summary-icon" aria-hidden="true">+</span></summary>
                  <div className="case-note-content">
                    <p>{project.detail}</p>
                    <div><span className="case-label">Focus areas</span><ul>{project.focus.map((item) => <li key={item}>{item}</li>)}</ul></div>
                    <p><span className="case-label">Exploration</span>{project.process}</p>
                    <p className="scope-note">Independent study / concept exploration. No launch metrics or validated outcomes are claimed.</p>
                  </div>
                </details>
              </article>
            ))}
          </div>
          <p className="archive-footnote"><span>↳</span> Project covers are editorial illustrations. They do not represent production interface screenshots.</p>
        </section>

        <section className="approach section-shell green-section" id="approach" aria-labelledby="approach-title">
          <div className="section-heading section-heading-light" data-reveal>
            <p className="eyebrow"><span className="section-number">03</span> How my brain works</p>
            <span className="heading-line"></span><span className="tiny-label">a design approach</span>
          </div>
          <div className="approach-title-row" data-reveal>
            <h2 id="approach-title">I don&apos;t start<br />with the <em>screen.</em></h2>
            <p>I start by getting clear on the user problem. Structure first, polish after. The work should make the next step feel obvious.</p>
          </div>
          <ol className="process-list">
            <li data-reveal><span className="process-num">01</span><div><h3>Understand the problem</h3><p>Clarify the task, the people involved and where the experience feels hard.</p></div><span className="process-mark">?</span></li>
            <li data-reveal><span className="process-num">02</span><div><h3>Look at what exists</h3><p>Use research, usability analysis and competitive review to find useful directions.</p></div><span className="process-mark">⌕</span></li>
            <li data-reveal><span className="process-num">03</span><div><h3>Shape the journey</h3><p>Organise information and map user flows before committing to a visual solution.</p></div><span className="process-mark">↗</span></li>
            <li data-reveal><span className="process-num">04</span><div><h3>Explore, then refine</h3><p>Move from wireframes to interfaces and prototypes, checking clarity along the way.</p></div><span className="process-mark">✳</span></li>
          </ol>
          <div className="process-foot" data-reveal><span>RESEARCH → STRUCTURE → INTERFACE</span><span>Clarity is part of the craft.</span></div>
        </section>

        <section className="toolbox section-shell paper-section" id="toolbox" aria-labelledby="toolbox-title">
          <div className="section-heading" data-reveal>
            <p className="eyebrow"><span className="section-number">04</span> The toolbox</p>
            <span className="heading-line"></span><span className="tiny-label">skills in practice</span>
          </div>
          <div className="toolbox-intro" data-reveal><h2 id="toolbox-title">A few ways<br />to <em>make things.</em></h2><p>My center of gravity is UI/UX and product design. Graphic, motion and 3D work add more ways to explore an idea.</p></div>
          <div className="toolbox-grid">
            <article className="tool-group" data-reveal><span className="tool-index">A / THINK</span><h3>UX + product</h3><p>User research · UX audits · Heuristic evaluation · Competitive analysis · User flows · Information architecture · Wireframing · UI design · Prototyping</p><span className="tool-scribble">start with<br />the why</span></article>
            <article className="tool-group" data-reveal><span className="tool-index">B / SEE</span><h3>Visual design</h3><p>Graphic design · Brand identity · Typography · Layout · Social media design · Photo editing · Visual storytelling</p><span className="tool-scribble tool-scribble-red">make it<br />read well</span></article>
            <article className="tool-group" data-reveal><span className="tool-index">C / MOVE</span><h3>Motion + 3D</h3><p>2D animation · Motion graphics · Video editing · 3D modelling · Visualisation</p><span className="tool-scribble">shape it<br />in time</span></article>
          </div>
          <div className="software-row" data-reveal>
            <span className="tool-index">TOOLS I USE</span>
            <div className="software-list"><span>Figma</span><span>FigJam</span><span>Photoshop</span><span>Illustrator</span><span>After Effects</span><span>Premiere Pro</span><span>Blender</span><span>Canva</span><span>Google Sheets</span><span>Google Forms</span></div>
          </div>
          <div className="learning-strip" data-reveal><div><span className="tool-index">ALWAYS LEARNING</span><strong>HTML + CSS</strong><small>front-end foundations</small></div><div><span className="tool-index">IN PROGRESS</span><strong>JavaScript · Data analytics</strong><small>building technical and analytical fluency</small></div><div><span className="tool-index">COMPLETED STUDY</span><strong>SQL · 2 UI design courses</strong><small>SQL learning and two Udemy UI design certifications</small></div></div>
        </section>

        <section className="beyond section-shell" aria-labelledby="beyond-title">
          <div className="section-heading" data-reveal>
            <p className="eyebrow"><span className="section-number">05</span> Beyond the screen</p>
            <span className="heading-line"></span><span className="tiny-label">one idea, many forms</span>
          </div>
          <div className="beyond-layout">
            <div className="beyond-copy" data-reveal><h2 id="beyond-title">A visual idea can live in <em>many places.</em></h2><p>Alongside interface design, I make graphics, edit video, explore 2D motion and build 3D work. Moving between these formats keeps visual communication at the heart of what I do.</p><div className="discipline-tags"><span>Graphic design</span><span>Motion</span><span>Video</span><span>3D</span></div></div>
            <div className="beyond-image" data-reveal><Image src="/images/shubham-portrait.webp" alt="Shubham Anand standing in a dark suit against a light studio background" width={848} height={1264} sizes="(max-width: 800px) 76vw, 34vw" /><div className="image-sunburst" aria-hidden="true">✳</div><span className="beyond-caption">A person before a portfolio.</span></div>
          </div>
          <div className="beyond-ribbon" aria-hidden="true"><span>VISUAL THINKING IN MOTION</span><span>VISUAL THINKING IN MOTION</span></div>
        </section>

        <section className="contact section-shell green-section" id="contact" aria-labelledby="contact-title">
          <div className="section-heading section-heading-light" data-reveal>
            <p className="eyebrow"><span className="section-number">06</span> The next chapter</p>
            <span className="heading-line"></span><span className="tiny-label">open to what&apos;s next</span>
          </div>
          <div className="contact-main" data-reveal>
            <p className="contact-overline">FULL-TIME · INTERNSHIP · FREELANCE</p>
            <h2 id="contact-title">Let&apos;s make<br />something <em>matter.</em></h2>
            <a className="contact-email" href="mailto:shubhamanandd2@gmail.com">shubhamanandd2@gmail.com <span aria-hidden="true">↗</span></a>
            <a className="contact-phone" href="tel:9523812053" aria-label="Call 9523812053">
              <span>Wanna talk more? Call me:</span><strong>9523812053</strong><span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="contact-details">
            <div><span>BASED IN</span><strong>Patna, Bihar, India</strong></div>
            <div className="social-links"><span>FIND ME AROUND</span><a href="https://www.linkedin.com/in/shubham-anand-8481b7251/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://www.instagram.com/shubhamanand28/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.behance.net/shubhamanand7" target="_blank" rel="noreferrer">Behance ↗</a></div>
            <a className="resume-link" href="/files/Shubham-Anand-CV.pdf" download="Shubham-Anand-CV.pdf"><span>Download résumé</span><span aria-hidden="true">↓</span></a>
          </div>
          <footer className="footer-close"><span>SHUBHAM ANAND</span><span>Made with thought, in Patna.</span><a href="#top">Back to the cover ↑</a></footer>
        </section>
      </main>
    </>
  );
}
