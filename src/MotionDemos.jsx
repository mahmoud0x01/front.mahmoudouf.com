import { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import references from './figma-motion.json';

const artwork = (file) => `${import.meta.env.BASE_URL}art/${file}`;

const gallery = [
  ['aethyros.png', 'Aethyros'],
  ['security-portfolio.jpg', 'Security portfolio'],
  ['coffee.jpg', 'The coffee reel'],
  ['aethyros.png', 'Product interfaces'],
  ['security-portfolio.jpg', 'Frontend systems'],
  ['coffee.jpg', 'Browser animation'],
  ['aethyros.png', 'Web design'],
  ['security-portfolio.jpg', 'Creative development'],
];

const team = [
  { image: 'mahmoud.webp', label: 'Mahmoud' },
  { text: 'Claude\nCode', label: 'Claude Code', color: '#f6ba9b' },
  { text: 'Codex', label: 'Codex', color: '#c9c6ff' },
  { text: '5+', label: '5+ years of practicing software development', color: '#ffdc58' },
  { image: 'coffee-cup.webp', label: 'Coffee' },
  { text: 'Figma', label: 'Figma', color: '#f7bdf5' },
  { text: 'React', label: 'React', color: '#bae6ff' },
  { text: 'TS', label: 'TypeScript', color: '#c9ec9c' },
];

function trackTransition(track, duration, repeat = 0) {
  return { duration, repeat, times: track.times, ease: track.ease };
}

export function ProjectMotion() {
  const stage = useRef(null);
  const visible = useInView(stage, { amount: 0.15 });
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const playing = visible && !reduced && !paused;

  return (
    <div className="card-demo" ref={stage}>
      <div className="card-stage" aria-hidden="true">
        <div className="card-space">
          {references.cards.nodes.map(({ id, depth, y }, index) => (
            <motion.div
              className="demo-card"
              key={id}
              data-motion-for={id}
              style={{ '--depth': depth }}
              initial={{ '--track-y': 0 }}
              animate={{ '--track-y': playing ? y.values : 0 }}
              transition={playing ? { '--track-y': trackTransition(y, references.cards.duration, Infinity) } : { duration: 0 }}
            >
              <img src={artwork(gallery[index][0])} alt="" loading="lazy" />
            </motion.div>
          ))}
        </div>
      </div>
      {!reduced && (
        <button className="demo-control" type="button" onClick={() => setPaused(!paused)}>
          {paused ? 'Play animation' : 'Pause animation'}
        </button>
      )}
    </div>
  );
}

export function TeamReveal() {
  const [play, setPlay] = useState(0);
  const reduced = useReducedMotion();

  return (
    <div className="team-demo">
      <div className="team-stage" aria-hidden="true">
        {references.team.nodes.map(({ id, x, y, scale }, index) => {
          const tracks = Object.fromEntries(Object.entries({
            '--track-x': x,
            '--track-y': y,
            '--track-scale': scale,
          }).filter(([, track]) => track));
          const animate = Object.fromEntries(Object.entries(tracks).map(([key, track]) => [
            key, play ? (reduced ? track.values.at(-1) : track.values) : track.values[0],
          ]));
          const transition = play && !reduced
            ? Object.fromEntries(Object.entries(tracks).map(([key, track]) => [key, trackTransition(track, references.team.duration)]))
            : { duration: 0 };
          const member = team[index];

          return (
            <motion.div
              key={`${id}-${play}`}
              data-motion-for={id}
              className="team-token"
              style={{ '--token-color': member.color }}
              initial={{ '--track-x': 0, '--track-y': 0, '--track-scale': 1, opacity: play ? 1 : 0 }}
              animate={animate}
              transition={transition}
            >
              {member.image ? <img src={artwork(member.image)} alt="" loading="lazy" /> : member.text}
            </motion.div>
          );
        })}
      </div>
      <button className="reveal-control" type="button" onClick={() => setPlay(play + 1)} aria-controls="team-details">
        {play ? 'Replay reveal' : 'Meet my team'}
      </button>
      <p id="team-details" className="visually-hidden" aria-live="polite">
        {play ? team.map(({ label }) => label).join(', ') : ''}
      </p>
    </div>
  );
}
