import teamImage from "../assets/team.jpg";

export function Header({ onApply }) {
  return (
    <header className="hero">
      <div className="hero-visual">
        <div className="hero-showreel">
          <img
            src={teamImage}
            alt="The Socialdaa team in Bengaluru"
          />
        </div>
        <div className="hero-glow" />
      </div>

      <div className="top">
        <a className="logo" href="#top">
          <img src="/logo.png" alt="Socialdaa" />
        </a>
      </div>

      <div className="hero-content">
        <div className="hero-eyebrow">
          Founders, CXOs, Professionals &amp; Industry Experts — This Is for You
        </div>
        <h1>
          We Turn Founders Into <span className="highlight">Authorities.</span>
        </h1>
        <p className="sub">
          We build personal brands that earn trust, create authority and
          <span className="break-line">
            {" "}
            turn attention into real opportunities.
          </span>
        </p>
        <p className="tagline">A strong, trusted face for your experience.</p>
        <p className="service-line">Strategy · Scripting · Shoot · Editing</p>
        <button className="btn btn-wide" onClick={onApply}>
          Build My Personal Brand
        </button>
        <p className="note">Selective Partnerships · Limited Monthly Slots</p>
      </div>

      {/* <div className="hero-proof" aria-label="Socialdaa service proof">
        <div>
          <strong>Strategic</strong>
          <small>Personal positioning</small>
        </div>
        <div>
          <strong>Done for you</strong>
          <small>Script to final edit</small>
        </div>
        <div>
          <strong>Built for trust</strong>
          <small>Not vanity content</small>
        </div>
      </div> */}
    </header>
  );
}
