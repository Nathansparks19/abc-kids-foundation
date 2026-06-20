import { Link } from 'react-router-dom';
import PhotoSlot from '../components/PhotoSlot';
import './Programs.css';

const PROGRAMS = [
  {
    code: 'File No. 01',
    title: 'Child Education & Care',
    summary: 'No child should miss school because of fees they cannot control.',
    points: [
      'School fees, books, and uniforms for children from struggling families',
      'After-school tutoring for children who have fallen behind',
      'Scholarships for standout students who need a path forward',
    ],
    tint: 'tint-coral',
    scene: 'learning',
  },
  {
    code: 'File No. 02',
    title: 'Widow Support',
    summary: 'Practical and financial support to help widows rebuild stability for themselves and their families.',
    points: [
      'Emergency financial assistance during the hardest months',
      'Skills training and small business support toward steady income',
      'Ongoing check-ins so no widow is left to manage alone',
    ],
    tint: 'tint-sage',
    scene: 'care',
  },
  {
    code: 'File No. 03',
    title: 'Health & Welfare',
    summary: 'Basic health and welfare support for individuals and families facing hardship.',
    points: [
      'Routine medical checkups and vaccination support for children',
      'Medical referrals and follow-up for ongoing health needs',
      'Food and welfare support for families in crisis',
    ],
    tint: 'tint-indigo',
    scene: 'hands',
  },
  {
    code: 'File No. 04',
    title: 'Community & Emergency Support',
    summary: "For the cases that don't fit neatly elsewhere — but still need a response.",
    points: [
      'Emergency support for individuals facing sudden hardship',
      'Community education and advocacy on issues affecting vulnerable groups',
      'Referrals and follow-up to connect people with the right help',
    ],
    tint: '',
    scene: 'community',
  },
];

export default function Programs() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Our programs</p>
          <h1>
            Four files, <span className="mark">one goal</span>: a better
            chance for whoever needs it.
          </h1>
          <p className="page-hero-sub">
            Each program is a different way we show up — for children,
            widows, and anyone in our communities facing real hardship.
          </p>
        </div>
      </section>

      <section className="programs-list">
        <div className="container">
          {PROGRAMS.map((program, i) => (
            <article className={`program-row ${i % 2 === 1 ? 'program-row--reverse' : ''}`} key={program.title}>
              <div className="program-row-photo">
                <PhotoSlot label={`Photo: ${program.title}`} variant={program.tint} scene={program.scene} />
              </div>
              <div className="program-row-content">
                <span className="program-code">{program.code}</span>
                <h2>{program.title}</h2>
                <p className="program-summary">{program.summary}</p>
                <ul>
                  {program.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <h2>Want to support one of these programs directly?</h2>
          <p>Tell us where you'd like your time or support to go.</p>
          <Link to="/get-involved" className="btn btn-coral">Get involved</Link>
        </div>
      </section>
    </>
  );
}
