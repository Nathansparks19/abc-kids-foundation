import PhotoSlot from '../components/PhotoSlot';
import './About.css';

const VALUES = [
  {
    title: 'Dignity first',
    desc: 'Everyone we work with is treated as a whole person with a story — never as a statistic or a charity case.',
    icon: 'M18 4l3 6 6 1-4.5 4.5L23.5 22 18 19l-5.5 3 1-6.5L9 11l6-1z',
  },
  {
    title: 'Community-rooted',
    desc: 'We work with families and local leaders, not around them. Lasting care starts with people who already know the need.',
    icon: 'M9 20v-4a3 3 0 013-3h0a3 3 0 013 3v4M5 20v-3a3 3 0 013-3M27 20v-3a3 3 0 00-3-3M18 13a3 3 0 100-6 3 3 0 000 6zM9 13a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM27 13a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  },
  {
    title: 'Accountable',
    desc: 'We track every case, every program, and every Naira. Transparency is how trust is earned and kept.',
    icon: 'M9 18l5 5 12-12',
  },
  {
    title: 'Persistent',
    desc: "We stay with a case until there's real change — not until the paperwork looks finished.",
    icon: 'M18 9v9l6 3.5M18 4a14 14 0 100 28 14 14 0 000-28z',
  },
];

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">About us</p>
          <h1>
            We started with <span className="mark">one child's file</span> —
            and kept opening doors for whoever needed one.
          </h1>
        </div>
      </section>

      <section className="hero-banner">
        <div className="container">
          <div className="hero-banner-photo">
            <PhotoSlot label="Photo: the foundation's community, wide shot" variant="tint-coral" scene="community" />
          </div>
        </div>
      </section>

      <section className="story-section">
        <div className="container story-grid">
          <div className="story-text">
            <h2>Our story</h2>
            <p>
              ABC Kids Foundation — Advocates for Better Care — began with a
              simple, uncomfortable observation: there were children in our
              own communities who were invisible to the systems meant to
              protect them. No file, no follow-up, no one asking what
              happened to them next.
            </p>
            <p>
              That's where our name comes from, and that's where our work
              started. But the more we showed up in these communities, the
              clearer it became that children weren't the only ones falling
              through the cracks. Widows raising families alone, with no
              one checking in. Elderly neighbors with no support system.
              Families one bad month away from crisis. The same care a
              child needs — to be seen, followed up with, and not
              forgotten — is care anyone in genuine need deserves.
            </p>
            <p>
              So the name stayed, because it's where we started and what we
              stand for. The work grew, because need doesn't stop at one
              age group. Today, ABC Kids Foundation supports children,
              widows, and anyone in our communities facing real hardship —
              with the same case-by-case attention we started with.
            </p>
          </div>
          <div className="story-side">
            <div className="story-photo">
              <PhotoSlot label="Photo: founder or team in the field" variant="tint-sage" scene="hands" />
            </div>
            <div className="story-pillquote">
              <p>"You don't fix what you refuse to see."</p>
              <span>— Foundation, founding note</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mission-band">
        <div className="container mission-grid">
          <div className="mission-block">
            <span className="eyebrow">Mission</span>
            <p>
              To advocate for and provide better care to vulnerable
              children, widows, and individuals in need — meeting urgent
              needs and working toward lasting change in their education,
              health, and stability.
            </p>
          </div>
          <div className="mission-block">
            <span className="eyebrow">Vision</span>
            <p>
              A future where no one in our communities — child, widow, or
              neighbor — is left without someone watching out for them,
              where care is consistent, not coincidental.
            </p>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">What guides us</p>
            <h2>Our values, in practice.</h2>
          </div>
          <div className="values-grid">
            {VALUES.map((v) => (
              <div className="value-card" key={v.title}>
                <svg className="value-icon" width="28" height="28" viewBox="0 0 36 36" fill="none">
                  <path d={v.icon} stroke="var(--color-coral)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
