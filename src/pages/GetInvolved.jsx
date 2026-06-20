import PhotoSlot from '../components/PhotoSlot';
import './GetInvolved.css';

const WAYS = [
  {
    code: 'File No. 01',
    title: 'Volunteer',
    desc: 'Give your time and skills — tutoring, healthcare visits, media, event support, or admin help.',
    action: 'Tell us how you\u2019d like to help via the contact page.',
    icon: 'M18 22a6 6 0 100-12 6 6 0 000 12zM9 31c0-4 4-7 9-7s9 3 9 7',
  },
  {
    code: 'File No. 02',
    title: 'Donate',
    desc: 'Your contribution goes directly toward education, healthcare, and welfare support for children, widows, and families in need.',
    action: 'See bank transfer details below.',
    icon: 'M18 8v20M13 12.5c0-2 2-3.5 5-3.5s5 1.5 5 3.5-2 3-5 3-5 1-5 3.5 2 3.5 5 3.5 5-1.5 5-3.5',
  },
  {
    code: 'File No. 03',
    title: 'Partner',
    desc: 'Run a business, church, or organization? Partner with us for outreach, sponsorships, or in-kind support.',
    action: 'Reach out and let\u2019s talk specifics.',
    icon: 'M12 18l4 4 8-8M9 9h18v18H9z',
  },
];

export default function GetInvolved() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Get involved</p>
          <h1>
            There's a place for you in <span className="mark">this work</span>.
          </h1>
          <p className="page-hero-sub">
            Not everyone can give the same thing — but everyone can give
            something. Here's how people support ABC Kids Foundation.
          </p>
        </div>
      </section>

      <section className="hero-banner">
        <div className="container">
          <div className="hero-banner-photo">
            <PhotoSlot label="Photo: volunteers or a giving moment" variant="tint-coral" scene="hands" />
          </div>
        </div>
      </section>

      <section className="ways-section">
        <div className="container ways-grid">
          {WAYS.map((way) => (
            <div className="way-card" key={way.title}>
              <svg className="way-icon" width="30" height="30" viewBox="0 0 36 36" fill="none">
                <path d={way.icon} stroke="var(--color-indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="program-code">{way.code}</span>
              <h2>{way.title}</h2>
              <p>{way.desc}</p>
              <p className="way-action">{way.action}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="donate-section">
        <div className="container">
          <div className="donate-card">
            <div className="donate-card-text">
              <p className="eyebrow">Bank transfer</p>
              <h2>Give directly to someone's care</h2>
              <p className="donate-note">
                We're setting up online giving — for now, donations can be
                made directly via bank transfer using the details below.
                Every transfer is logged and accounted for.
              </p>
            </div>
            <div className="donate-details">
              <div className="donate-row">
                <span className="donate-label">Account name</span>
                <span className="donate-value">ABC Kids Foundation</span>
              </div>
              <div className="donate-row">
                <span className="donate-label">Bank</span>
                <span className="donate-value">[Bank name]</span>
              </div>
              <div className="donate-row">
                <span className="donate-label">Account number</span>
                <span className="donate-value">[0000000000]</span>
              </div>
              <p className="donate-footnote">
                After giving, you're welcome to send a note via our contact
                page so we can confirm receipt and say thank you properly.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
