import { Link } from 'react-router-dom';
import './Home.css';

const PROGRAMS_PREVIEW = [
  {
    code: 'File No. 01',
    title: 'Child Education & Care',
    desc: 'School fees, books, and support for children whose families are struggling to provide.',
    photo: '/photos/program-education.jpg',
    alt: 'Children at an ABC Kids Foundation education event',
  },
  {
    code: 'File No. 02',
    title: 'Widow Support',
    desc: 'Practical and financial support to help widows rebuild stability for themselves and their families.',
    photo: '/photos/program-widow.jpg',
    alt: 'Women and children receiving support from ABC Kids Foundation',
  },
  {
    code: 'File No. 03',
    title: 'Health & Welfare',
    desc: 'Medical support and basic welfare assistance for individuals and families facing hardship.',
    photo: '/photos/program-health.jpg',
    alt: 'ABC Kids Foundation community health and welfare outreach',
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <div className="hero-stamp">
              <p className="eyebrow">ABC Kids Foundation</p>
              <span className="hero-stamp-divider" />
              <span className="hero-stamp-sub">Est. community advocacy</span>
            </div>
            <h1 className="hero-title">
              Care for <span className="mark">anyone who needs it</span> —
              that's the whole point.
            </h1>
            <p className="hero-sub">
              ABC Kids — Advocates for Better Care — works alongside families
              and communities in Nigeria to support children, widows, and
              anyone facing hardship, with practical help and a hand to hold
              along the way.
            </p>
            <div className="hero-actions">
              <Link to="/get-involved" className="btn btn-primary">Get involved</Link>
              <Link to="/about" className="btn btn-secondary">Our story</Link>
            </div>
          </div>
          <div className="hero-photo">
            <img
              src="/photos/hero.jpg"
              alt="ABC Kids Foundation community gathering"
              className="hero-img"
            />
            <div className="hero-photo-tag">
              <span className="hero-photo-tag-label hero-photo-tag-label--main">Every case, followed through.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="intro">
        <div className="container intro-inner">
          <div className="intro-photo">
            <img
              src="/photos/intro.jpg"
              alt="ABC Kids Foundation community outreach"
              className="intro-img"
            />
          </div>
          <div className="intro-text">
            <p className="eyebrow">Why we exist</p>
            <h2>Care shouldn't depend on luck.</h2>
            <p>
              Too many people fall through the cracks — not because no one
              cares, but because no one is keeping watch. ABC Kids Foundation
              exists to be that watch: finding people in need in our
              communities, whether children, widows, or anyone going through
              a hard season, and walking with them until things are better.
            </p>
            <Link to="/about" className="text-link">Read our full story →</Link>
          </div>
        </div>
      </section>

      <section className="programs-preview">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">What we do</p>
            <h2>Three ways we show up for people in need.</h2>
          </div>
          <div className="program-cards">
            {PROGRAMS_PREVIEW.map((p) => (
              <div className="program-card" key={p.title}>
                <div className="program-card-photo">
                  <img src={p.photo} alt={p.alt} />
                </div>
                <div className="program-card-body">
                  <span className="program-code">{p.code}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="programs-cta">
            <Link to="/programs" className="btn btn-secondary">See all programs</Link>
          </div>
        </div>
      </section>

      <section className="quote-band">
        <div className="container quote-inner">
          <p className="quote-text">"No one on our list is forgotten."</p>
          <span className="quote-source">— ABC Kids Foundation</span>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <h2>You can be part of someone's better story.</h2>
          <p>Whether it's your time, your skills, or your support — there's a place for you here.</p>
          <Link to="/get-involved" className="btn btn-coral">Get involved today</Link>
        </div>
      </section>
    </>
  );
}
