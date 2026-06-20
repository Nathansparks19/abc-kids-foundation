import { useState } from 'react';
import PhotoSlot from '../components/PhotoSlot';
import './Contact.css';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', reason: 'General inquiry', message: '' });

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend connected yet — opens the user's email client with prefilled content.
    const subject = encodeURIComponent(`${form.reason} — message from ${form.name || 'website visitor'}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:hello@abckidsfoundation.org?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Contact</p>
          <h1>
            Let's talk about <span className="mark">how you can help</span>.
          </h1>
          <p className="page-hero-sub">
            Questions, partnership ideas, volunteer interest, or someone you
            think we should know about — reach out.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container contact-grid">
          <div className="contact-info">
            <div className="contact-photo">
              <PhotoSlot label="Photo: the team or office" variant="tint-sage" scene="community" />
            </div>
            <div className="contact-info-block">
              <h3>Email</h3>
              <a href="mailto:hello@abckidsfoundation.org">hello@abckidsfoundation.org</a>
            </div>
            <div className="contact-info-block">
              <h3>Phone</h3>
              <a href="tel:+2340000000000">+234 000 000 0000</a>
            </div>
            <div className="contact-info-block">
              <h3>Location</h3>
              <p>Lagos, Nigeria</p>
            </div>
            <div className="contact-info-block">
              <h3>Office hours</h3>
              <p>Monday – Friday, 9am – 5pm</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            {submitted ? (
              <div className="form-success">
                <h3>Opening your email app…</h3>
                <p>
                  If nothing opened, email us directly at{' '}
                  <a href="mailto:hello@abckidsfoundation.org">hello@abckidsfoundation.org</a>.
                </p>
              </div>
            ) : (
              <>
                <div className="form-row">
                  <label htmlFor="name">Full name</label>
                  <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} />
                </div>
                <div className="form-row">
                  <label htmlFor="email">Email address</label>
                  <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} />
                </div>
                <div className="form-row">
                  <label htmlFor="reason">Reason for reaching out</label>
                  <select id="reason" name="reason" value={form.reason} onChange={handleChange}>
                    <option>General inquiry</option>
                    <option>Volunteering</option>
                    <option>Donating</option>
                    <option>Partnership</option>
                    <option>Referring someone in need</option>
                  </select>
                </div>
                <div className="form-row">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="5" required value={form.message} onChange={handleChange}></textarea>
                </div>
                <button type="submit" className="btn btn-primary">Send message</button>
              </>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
