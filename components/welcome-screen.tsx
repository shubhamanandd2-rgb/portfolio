export default function WelcomeScreen() {
  return (
    <details className="welcome-screen" open>
      <summary className="welcome-screen__enter" aria-label="Enter Shubham Anand's portfolio">
        <span>Enter portfolio</span><span aria-hidden="true">↘</span>
      </summary>
      <figure className="welcome-screen__film">
        <span className="welcome-screen__film-tag">Moving note / 01</span>
        <video
          className="welcome-screen__film-video"
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="auto"
          aria-label="Welcome video from Shubham Anand"
        >
          <source src="/videos/welcome-video.mp4" type="video/mp4" />
          Your browser does not support embedded video.
        </video>
        <figcaption className="welcome-screen__film-caption">
          <span>A personal hello</span><span aria-hidden="true">↗</span>
        </figcaption>
      </figure>
      <div className="welcome-screen__inner">
        <header className="welcome-screen__top">
          <span className="welcome-screen__mark" aria-hidden="true">SA</span>
          <span className="welcome-screen__name">Shubham Anand</span>
          <span className="welcome-screen__folio">Portfolio / Patna, India</span>
        </header>
        <div className="welcome-screen__message">
          <p className="welcome-screen__eyebrow">UI / UX · Product · Visuals</p>
          <h1 className="welcome-screen__headline"><span>Namaste,</span><em>Hello.</em></h1>
          <p className="welcome-screen__deck">I&apos;m Shubham Anand — a visual thinker building clearer digital experiences.</p>
          <p className="welcome-screen__note">Applied Art roots <span aria-hidden="true">/</span> Patna, India</p>
        </div>
        <footer className="welcome-screen__footer">
          <span>A personal portfolio</span>
          <span className="welcome-screen__footer-line" aria-hidden="true"></span>
          <span>Made with thought</span>
        </footer>
      </div>
    </details>
  );
}