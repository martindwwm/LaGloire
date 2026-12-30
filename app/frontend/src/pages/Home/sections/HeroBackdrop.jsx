import styles from './HeroSection.module.css';

const HERO_MOTES = [
  { id: 'mote-1', left: '11%', top: '66%', size: 2, delay: '0s', duration: '11s', drift: '10px' },
  { id: 'mote-2', left: '19%', top: '34%', size: 3, delay: '2.1s', duration: '13s', drift: '-12px' },
  { id: 'mote-3', left: '27%', top: '74%', size: 1.5, delay: '4.4s', duration: '9.5s', drift: '8px' },
  { id: 'mote-4', left: '35%', top: '24%', size: 2.5, delay: '1.2s', duration: '12s', drift: '-8px' },
  { id: 'mote-5', left: '44%', top: '78%', size: 2, delay: '3.6s', duration: '10.5s', drift: '12px' },
  { id: 'mote-6', left: '53%', top: '22%', size: 1.5, delay: '5.2s', duration: '11.5s', drift: '-6px' },
  { id: 'mote-7', left: '62%', top: '72%', size: 3, delay: '0.8s', duration: '12.5s', drift: '-10px' },
  { id: 'mote-8', left: '70%', top: '28%', size: 2, delay: '2.9s', duration: '10s', drift: '10px' },
  { id: 'mote-9', left: '78%', top: '64%', size: 2.5, delay: '1.7s', duration: '11.5s', drift: '-12px' },
  { id: 'mote-10', left: '86%', top: '38%', size: 2, delay: '4.1s', duration: '13s', drift: '8px' },
  { id: 'mote-11', left: '91%', top: '70%', size: 1.5, delay: '2.4s', duration: '9.5s', drift: '-8px' },
];

/** Décor lumineux du hero centré : faisceaux descendants, poussières d'or et horizon courbé. */
export function HeroBackdrop() {
  return (
    <>
      <div className={styles.heroRays} aria-hidden="true" />
      <div className={styles.heroMotes} aria-hidden="true">
        {HERO_MOTES.map((mote) => (
          <span
            key={mote.id}
            className={styles.heroMote}
            style={{
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              animationDelay: mote.delay,
              animationDuration: mote.duration,
              '--mote-drift': mote.drift,
            }}
          />
        ))}
      </div>
      <div className={styles.heroHorizon} aria-hidden="true" />
    </>
  );
}
