import { useState } from 'react';
import { FiArrowUpRight, FiBriefcase, FiCalendar, FiCheck, FiHeart, FiUsers } from 'react-icons/fi';
import SectionHeading from './motion/SectionHeading';
import Reveal from './motion/Reveal';
import CertLightbox from './CertLightbox';
import { useContent } from '../context/useLang';
import './Events.css';

const kindIcons = { work: FiBriefcase, volunteer: FiHeart };

const RECENT_MONTHS = 6;

function isRecent(when) {
  const [year, month] = when.split('-').map(Number);
  const now = new Date();
  return (now.getFullYear() - year) * 12 + now.getMonth() + 1 - month <= RECENT_MONTHS;
}

function EventCard({ event, wide, recent }) {
  const t = useContent().ui.events;
  const [viewing, setViewing] = useState(null);
  const KindIcon = kindIcons[event.kind];
  const [cover, ...rest] = event.photos;
  const single = wide || rest.length === 1; // one extra photo is a small labelled button, more become tiles
  const gallery = event.photos.map((p) => ({ ...p, issuer: event.host, label: p.alt }));

  return (
    <article className={`event-card card${wide ? ' is-wide' : ''}${recent ? ' is-recent' : ''}`}>
      <button type="button" className={`event-cover${cover.framed ? ' is-framed' : ''}`} onClick={() => setViewing(0)} aria-label={t.viewPhoto(cover.title)}>
        <img src={cover.image} alt={cover.alt} width={cover.width} height={cover.height} style={{ objectPosition: wide ? cover.focusWide : cover.focus }} loading="lazy" decoding="async" />
        <span className="event-kind">
          <KindIcon aria-hidden="true" /> {t.kinds[event.kind]}
        </span>
      </button>

      <div className="event-body">
        <p className="event-tags">
          <span className="event-role">{event.role}</span>
          <span className="event-when">
            {recent ? <strong>{t.recent}</strong> : <FiCalendar aria-hidden="true" />}
            {event.date}
          </span>
        </p>
        <h4 className="event-title">{event.title}</h4>
        <p className="event-meta">
          <span><FiUsers aria-hidden="true" /> {event.host}</span>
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
        {!single && rest.length > 0 && (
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
          {single && rest.map((p, i) => (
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
  // newest first everywhere: the cards in a group, and the group that holds the newest card
  const sorted = [...events].sort((a, b) => b.when.localeCompare(a.when));
  const kinds = [...new Set(sorted.map((e) => e.kind))];
  return (
    <section id="events" className="section events">
      <div className="container">
        <SectionHeading index="05" eyebrow={t.eyebrow} title={t.title} highlight={t.highlight} subtitle={t.subtitle} />
        <div className="events-groups">
          {kinds.map((kind) => {
            const list = sorted.filter((e) => e.kind === kind);
            const Icon = kindIcons[kind];
            return (
              <div key={kind} className={`events-group is-${kind}`}>
                <h3 className="events-group-title">
                  <span aria-hidden="true"><Icon /></span> {t.groups[kind]}
                </h3>
                <div className="events-list">
                  {list.map((e, i) => {
                    // an odd number of cards: the first one takes the full row, so no gap is left
                    const wide = i === 0 && list.length % 2 === 1;
                    return (
                      <Reveal key={e.url} delay={(i % 2) * 0.1} className={`event-wrap${wide ? ' is-wide' : ''}`}>
                        <EventCard event={e} wide={wide} recent={e === sorted[0] && isRecent(e.when)} />
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
