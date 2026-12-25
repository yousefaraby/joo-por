import { FiBriefcase, FiHeart, FiMapPin } from 'react-icons/fi';
import SectionHeading from './motion/SectionHeading';
import Reveal from './motion/Reveal';
import { useContent } from '../context/useLang';
import './Experience.css';

const groups = [
  { kind: 'work', icon: FiBriefcase },
  { kind: 'volunteer', icon: FiHeart },
];

export default function Experience() {
  const { experience, ui } = useContent();
  const t = ui.experience;
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <SectionHeading
          index="02"
          eyebrow={t.eyebrow}
          title={t.title}
          highlight={t.highlight}
        />
        <div className="xp-groups">
          {groups.map(({ kind, icon: Icon }) => (
            <div key={kind} className={`xp-group is-${kind}`}>
              <h3 className="xp-group-title">
                <span aria-hidden="true"><Icon /></span> {t[kind]}
              </h3>
              <ol className="xp">
                {experience.filter((job) => job.kind === kind).map((job, i) => (
                  <Reveal as="li" key={job.org} delay={i * 0.1} className={`xp-item${job.current ? ' is-current' : ''}`}>
                    <span className="xp-dot" aria-hidden="true" />
                    <div className="xp-card card">
                      <div className="xp-top">
                        <span className="xp-period">{job.period}</span>
                        {job.current && <span className="xp-badge">{t.current}</span>}
                      </div>
                      <h4 className="xp-role">{job.role}</h4>
                      <p className="xp-org">
                        <FiBriefcase aria-hidden="true" /> {job.org}
                        <span className="xp-sep" aria-hidden="true">·</span>
                        <FiMapPin aria-hidden="true" /> {job.place}
                      </p>
                      <ul className="xp-points">
                        {job.points.map((p) => <li key={p}>{p}</li>)}
                      </ul>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
