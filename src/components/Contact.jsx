import { useState } from 'react';
import { FiArrowUpRight, FiDownload, FiFileText, FiLinkedin, FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi';
import { SiWhatsapp } from 'react-icons/si';
import SectionHeading from './motion/SectionHeading';
import Reveal from './motion/Reveal';
import { certifications, profile } from '../data/portfolio';
import './Contact.css';

const fields = [
  { name: 'name', label: 'Your name', autoComplete: 'name', maxLength: 100 },
  { name: 'email', label: 'Your email', type: 'email', autoComplete: 'email', maxLength: 254 },
  { name: 'message', label: 'Tell me about your project', as: 'textarea', rows: 5, maxLength: 3000 },
];

function Field({ as: Tag = 'input', name, label, ...props }) {
  return (
    <label className={`contact-field contact-field-${name}`}>
      <span>{label}</span>
      <Tag name={name} required {...props} />
    </label>
  );
}

export default function Contact() {
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState(null);

  async function submit(event) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setPending(true);
    setFeedback(null);
    try {
      // On the live site (Vercel) messages go to Formspree, which emails them.
      // Without a Formspree ID (local dev) they go to the Express API in server/.
      const formspreeId = import.meta.env.VITE_FORMSPREE_ID || profile.formspreeId;
      const response = await fetch(formspreeId ? `https://formspree.io/f/${formspreeId}` : '/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formspreeId ? { ...data, _subject: `Portfolio message from ${data.name}` } : data),
      });
      const result = await response.json();
      const saved = formspreeId ? response.ok && result.ok !== false : response.ok && result.status === 'saved';
      if (!saved) {
        throw new Error(result.errors?.[0]?.message || result.error || 'The message could not be sent.');
      }
      form.reset();
      setFeedback({ text: 'Thanks! Your message has been sent. I’ll get back to you soon.' });
    } catch (error) {
      const text = error instanceof SyntaxError || error instanceof TypeError
        ? 'The contact service is unavailable. Please try again or reach out on LinkedIn.'
        : error.message;
      setFeedback({ text, error: true });
    } finally {
      setPending(false);
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHeading
          index={certifications.length ? '06' : '05'}
          eyebrow="Contact"
          title="Let’s build something together"
          highlight="together"
          subtitle="Send a message about a project or a backend development opportunity."
        />
        <div className="contact-grid">
          <Reveal direction="right" className="contact-methods">
            <a className="contact-method card" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <span className="contact-method-icon"><FiLinkedin aria-hidden="true" /></span>
              <span><small>LinkedIn</small><strong>{profile.firstName} {profile.lastName}</strong></span>
              <FiArrowUpRight className="contact-method-arrow" aria-hidden="true" />
            </a>

            <a className="contact-method card" href={`mailto:${profile.email}`}>
              <span className="contact-method-icon"><FiMail aria-hidden="true" /></span>
              <span><small>Email</small><strong>{profile.email}</strong></span>
              <FiArrowUpRight className="contact-method-arrow" aria-hidden="true" />
            </a>

            <a className="contact-method card" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
              <span className="contact-method-icon"><FiPhone aria-hidden="true" /></span>
              <span><small>Phone</small><strong>{profile.phone}</strong></span>
              <FiArrowUpRight className="contact-method-arrow" aria-hidden="true" />
            </a>

            <a className="contact-method card" href={profile.resume} download>
              <span className="contact-method-icon"><FiFileText aria-hidden="true" /></span>
              <span><small>Resume</small><strong>Download my resume (PDF)</strong></span>
              <FiDownload className="contact-method-arrow" aria-hidden="true" />
            </a>

            <div className="contact-method card contact-info-badge">
              <span className="contact-method-icon"><FiMapPin aria-hidden="true" /></span>
              <span>
                <small>Location & Work</small>
                <strong>{profile.location} <span className="remote-pill">· {profile.workPreference}</span></strong>
              </span>
            </div>
          </Reveal>
          <Reveal direction="left" delay={0.15}>
            <form className="contact-form card" onSubmit={submit} aria-busy={pending}>
              <fieldset disabled={pending}>
                <div className="contact-fields">
                  {fields.map((field) => <Field key={field.name} {...field} />)}
                </div>
                <button type="submit" className="btn btn-primary">
                  {pending ? 'Sending…' : 'Send message'} <FiSend aria-hidden="true" />
                </button>
              </fieldset>
              {feedback && (
                <p className="contact-feedback" role={feedback.error ? 'alert' : 'status'}>{feedback.text}</p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
