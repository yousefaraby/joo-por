import { useState } from 'react';
import { FiArrowUpRight, FiBriefcase, FiCalendar, FiCheck, FiHeart, FiUsers } from 'react-icons/fi';
import SectionHeading from './motion/SectionHeading';
import Reveal from './motion/Reveal';
import CertLightbox from './CertLightbox';
import { useContent } from '../context/useLang';
import './Events.css';

const kindIcons = { work: FiBriefcase, volunteer: FiHeart };

function EventCard({ event, featured }) {
  const t = useContent().ui.events;
  const [viewing, setViewing] = useState(null);
  const KindIcon = kindIcons[event.kind];
  const [cover, ...rest] = event.photos;
  const gallery = event.photos.map((p) => ({ ...p, issuer: event.host, label: p.alt }));

  return (
    <article className={`event-card card${featured ? ' is-featured' : ''}`}>
      <button type="button" className="event-cover" onClick={() => setViewing(0)} aria-label={t.viewPhoto(cover.title)}>
        <img src={cover.image} alt={cover.alt} width={cover.width} height={cover.height} style={cover.focus && { objectPosition: cover.focus }} loading="lazy" decoding="async" />
        {KindIcon && (
          <span className={`event-kind is-${event.kind}`}>
            <KindIcon aria-hidden="true" /> {t.kinds[event.kind]}
          </span>
        )}
      </button>

      <div className="event-body">
        <span className="event-role">{event.role}</span>
        <h3 className="event-title">{event.title}</h3>
        <p className="event-meta">
          <span><FiUsers aria-hidden="true" /> {event.host}</span>
          <span><FiCalendar aria-hidden="true" /> {event.date}</span>
        </p>
        <p className="event-desc">{event.description}</p>
        <ul className="event-points">
          {event.points.map((p) => (
            <li key={p}><FiCheck aria-hidden="true" />{p}</li>
          ))}
        </ul>
        {event.stats && (
          <dl className="event-stats">
            {event.stats.map((s) => (
              <div key={s.label}>
                <dd>{s.value}</dd>
                <dt>{s.label}</dt>
              </div>
            ))}
          </dl>
        )}
        {!featured && rest.length > 0 && (
          <div className="event-photos">
            {rest.map((p, i) => (
              <button key={p.image} type="button" onClick={() => setViewing(i + 1)} aria-label={t.viewPhoto(p.title)}>
                <img src={p.image} alt="" width={p.width} height={p.height} style={p.focus && { objectPosition: p.focus }} loading="lazy" decoding="async" />
                <span>{p.title}</span>
              </button>
            ))}
          </div>
        )}
        <div className="event-foot">
          {featured && rest.map((p, i) => (
            <button key={p.image} type="button" className="event-thumb" onClick={() => setViewing(i + 1)} aria-label={t.viewPhoto(p.title)}>
              <img src={p.image} alt="" width={p.width} height={p.height} loading="lazy" decoding="async" />
              <span>{p.title}</span>
            </button>
          ))}
          {event.url && (
            <a href={event.url} className="event-link" target="_blank" rel="noopener noreferrer">
              {t.linkedinPost} <FiArrowUpRight />
            </a>
          )}
        </div>
      </div>

      <CertLightbox items={gallery} index={viewing} onChange={setViewing} onClose={() => setViewing(null)} />
    </article>
  );
}

export default function Events() {
  const { events, ui } = useContent();
  const t = ui.events;
  return (
    <section id="events" className="section events">
      <div className="container">
        <SectionHeading index="05" eyebrow={t.eyebrow} title={t.title} highlight={t.highlight} subtitle={t.subtitle} />
        <div className="events-list">
          {events.map((e, i) => (
            <Reveal key={e.url} delay={i ? (i - 1) * 0.1 : 0} className={i === 0 ? 'event-wrap is-featured' : 'event-wrap'}>
              <EventCard event={e} featured={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
