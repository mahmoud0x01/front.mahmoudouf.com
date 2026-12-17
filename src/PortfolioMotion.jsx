import { useEffect, useRef } from 'react';
import { motion, useAnimate, useInView, usePageInView, useReducedMotion } from 'motion/react';
import references from './figma-motion.json';

const artwork = (file) => `${import.meta.env.BASE_URL}art/${file}`;
const crops = [46, 26, 67, 12, 81, 38, 59, 91];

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

export function ProjectPreview({ image, alt, paused }) {
  const [scope, animate] = useAnimate();
  const playback = useRef([]);
  const visible = useInView(scope, { amount: 0.2 });
  const pageVisible = usePageInView();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const clips = references.cards.nodes.map(({ id, y }) => animate(
      `[data-motion-for="${id}"]`,
      { '--track-y': y.values },
      { ...trackTransition(y, references.cards.duration), repeat: Infinity, autoplay: false },
    ));
    playback.current = clips;

    return () => {
      for (const clip of clips) clip.cancel();
      playback.current = [];
    };
  }, [animate, reduced]);

  useEffect(() => {
    const running = visible && pageVisible && !paused;
    for (const clip of playback.current) {
      if (running) clip.play();
      else clip.pause();
    }
  }, [visible, pageVisible, paused, reduced]);

  return (
    <div className="project-preview" ref={scope} data-motion-visible={visible && !reduced}>
      <img className="project-image" src={artwork(image)} alt={alt} loading="lazy" />
      {!reduced && (
        <div className="card-stage" aria-hidden="true">
          <div className="card-space">
            {references.cards.nodes.map(({ id, depth }, index) => (
              <div
                className="preview-card"
                key={id}
                data-motion-for={id}
                style={{ '--depth': depth, '--crop': `${crops[index]}%` }}
              >
                <img src={artwork(image)} alt="" loading="lazy" draggable="false" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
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
