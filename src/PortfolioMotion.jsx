import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import references from './figma-motion.json';

const artwork = (file) => `${import.meta.env.BASE_URL}art/${file}`;

const team = [
  { image: 'mahmoud.webp' },
  { text: 'Claude\nCode', color: '#f6ba9b' },
  { text: 'Codex', color: '#c9c6ff' },
  { text: '5+', color: '#ffdc58' },
  { image: 'coffee-cup.webp' },
  { text: 'Figma', color: '#f7bdf5' },
  { text: 'React', color: '#bae6ff' },
  { text: 'TS', color: '#c9ec9c' },
];

function trackTransition(track, duration) {
  return { duration, times: track.times, ease: track.ease };
}

// With the whole section as one subject, use the first card's complete lift and return.
const sectionTrack = references.cards.nodes[0].y;
const liftWindow = sectionTrack.times[2];
const sectionLift = sectionTrack.values.slice(0, 3).map(value => value / sectionTrack.values[1]);
const sectionTransition = {
  duration: references.cards.duration * liftWindow,
  times: sectionTrack.times.slice(0, 3).map(time => time / liftWindow),
  ease: sectionTrack.ease.slice(0, 2),
};

export function PortfolioSectionMotion({ children }) {
  const section = useRef(null);
  const visible = useInView(section, { once: true, margin: '0px 0px -100px 0px' });
  const reduced = useReducedMotion();

  return (
    <section className="work container" id="work" ref={section} aria-labelledby="work-title">
      <motion.div
        className="work-stage"
        initial={false}
        animate={{ '--section-lift': visible && !reduced ? sectionLift : 0 }}
        transition={{ '--section-lift': sectionTransition }}
      >
        {children}
      </motion.div>
    </section>
  );
}

export function TeamReveal({ children }) {
  const stage = useRef(null);
  const visible = useInView(stage, { once: true, amount: 0.3 });
  const reduced = useReducedMotion();

  return (
    <div className="team-display" ref={stage}>
      {children}
      <div className="team-stage" aria-hidden="true">
        {references.team.nodes.map(({ id, x, y, scale }, index) => {
          const tracks = Object.entries({
            '--track-x': x,
            '--track-y': y,
            '--track-scale': scale,
          }).filter(([, track]) => track);
          const animate = Object.fromEntries(tracks.map(([key, track]) => [
            key, reduced ? track.values.at(-1) : visible ? track.values : track.values[0],
          ]));
          const transition = reduced || !visible
            ? { duration: 0 }
            : Object.fromEntries(tracks.map(([key, track]) => [key, trackTransition(track, references.team.duration)]));
          const member = team[index];

          return (
            <motion.div
              key={id}
              data-motion-for={id}
              className="team-token"
              style={{ '--token-color': member.color }}
              initial={false}
              animate={animate}
              transition={transition}
            >
              {member.image ? <img src={artwork(member.image)} alt="" loading="lazy" /> : member.text}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
