import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/*
 * A little pixel-art robot that walks across the screen as you scroll.
 * Every ~1.4 screens of scrolling it crosses from one side to the other, then turns
 * and walks back. The walk is a real 4-frame sprite cycle that advances with the
 * distance it covers, so its feet always match its speed. Scroll fast and it runs.
 *
 * Sprites are 16 × 20 pixels. Letters are colours (see PALETTE); '.' is empty.
 */
const PALETTE = {
  K: '#3b3350', // outline
  L: '#c9b8ff', // lavender body
  l: '#a995ef', // lavender shade (back leg / arm)
  S: '#d3f3e6', // mint face screen
  E: '#3b3350', // eyes
  P: '#ff9ebd', // pink cheeks
  W: '#ffffff',
  B: '#8fcaf2', // sky
  Y: '#ffe08a', // butter
  R: '#ff8fbf', // antenna light
};

const HEAD = [
  '.......R........',
  '......RRR.......',
  '.......K........',
  '...KKKKKKKKKK...',
  '..KLLLLLLLLLLK..',
  '..KLSSSSSSSSLK..',
  '.BKLSSESSSESLKB.',
  '.BKLSSESSSESLKB.',
  '..KLSSSSSSSSLK..',
  '..KLSPSKKSPSLK..',
  '..KLLLLLLLLLLK..',
  '...KKKKKKKKKK...',
  '....KKKKKKKK....',
  '...KLLLLLLLLK...',
  '...KLWPWBWYLK...',
  '...KLLLLLLLLK...',
  '...KKKKKKKKKK...',
];

// Eyes closed (for blinking): replaces rows 6 and 7
const BLINK = ['.BKLSSSSSSSSLKB.', '.BKLSEESSEESLKB.'];

// Legs (rows 17–19) and arms (rows 13–15, drawn over the body edge) for each frame.
// Front leg is lavender (L), back leg is the shade (l).
const FRAMES = [
  {
    // stand
    legs: ['....KLK..KlK....', '....KLK..KlK....', '....KKKK.KKKK...'],
    arm: [[13, 13], [13, 14], [13, 15]],
  },
  {
    // front leg forward
    legs: ['....KlK..KLK....', '...KlK....KLK...', '..KKKK.....KKKK.'],
    arm: [[12, 13], [13, 14], [14, 15]],
  },
  {
    // passing
    legs: ['.....KlKKLK.....', '.....KlKKLK.....', '.....KKKKKKK....'],
    arm: [[13, 13], [13, 14], [13, 15]],
  },
  {
    // front leg back
    legs: ['....KLK..KlK....', '...KLK....KlK...', '..KKKK.....KKKK.'],
    arm: [[13, 13], [12, 14], [11, 15]],
  },
];

function Pixels({ rows, y0 = 0 }) {
  return rows.flatMap((row, y) =>
    [...row].map((ch, x) =>
      ch === '.' ? null : <rect key={`${x}-${y + y0}`} x={x} y={y + y0} width="1.02" height="1.02" fill={PALETTE[ch]} />,
    ),
  );
}

function Sprite({ frame, blink }) {
  const head = blink ? [...HEAD.slice(0, 6), ...BLINK, ...HEAD.slice(8)] : HEAD;
  const f = FRAMES[frame];
  return (
    <>
      <Pixels rows={head} />
      <Pixels rows={f.legs} y0={17} />
      {/* front arm: a 1-pixel-wide limb with an outline hand */}
      {f.arm.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="1.02" height="1.02" fill={i === 2 ? PALETTE.K : PALETTE.L} />
      ))}
    </>
  );
}

export default function PixelRobot() {
  const wrap = useRef(null);
  const flip = useRef(null);
  const bodyRef = useRef(null);
  const dust = useRef(null);
  const [frame, setFrame] = useState(0);
  const [blink, setBlink] = useState(false);
  const [bubble, setBubble] = useState('start'); // 'start' | 'end' | ''

  // blink every few seconds
  useEffect(() => {
    let t;
    const loop = () => {
      setBlink(true);
      setTimeout(() => setBlink(false), 140);
      t = setTimeout(loop, 2500 + Math.random() * 2500);
    };
    t = setTimeout(loop, 2000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const width = () => (window.innerWidth < 640 ? 64 : 88);
    let x = null;
    let vel = 0; // px per ms, signed
    let frameClock = 0;
    let step = 0;
    let facing = 1;
    let lastT = performance.now();
    let raf = 0;
    let shown = -1;

    // Walking pace: it walks steadily towards where it should be instead of jumping there,
    // and breaks into a run only when it has fallen far behind.
    const WALK = 0.16; // px per ms (~160 px/s)
    const RUN = 0.55; // px per ms
    const ACCEL = 0.0012; // how quickly it speeds up / slows down

    const tick = (now) => {
      const dt = Math.min(48, now - lastT) || 16;
      lastT = now;
      const W = window.innerWidth;
      const H = window.innerHeight;
      const w = width();
      const h = w * (20 / 16);

      // target: back and forth across the screen, once per ~1.4 screens of scrolling
      const u = window.scrollY / (H * 1.4);
      const k = Math.floor(u);
      const f = u - k;
      const along = k % 2 === 0 ? f : 1 - f;
      const tx = 12 + along * (W - w - 24);
      if (x === null) x = tx;

      const gap = tx - x;
      const running = Math.abs(gap) > W * 0.18;
      const cruise = running ? RUN : WALK;
      // ease in and out: slow down as it arrives
      const wanted = Math.abs(gap) < 2 ? 0 : Math.sign(gap) * Math.min(cruise, Math.abs(gap) * 0.004 + 0.04);
      vel += Math.max(-ACCEL * dt, Math.min(ACCEL * dt, wanted - vel));
      x += vel * dt;
      if (Math.abs(gap) < 0.5 && Math.abs(vel) < 0.02) vel = 0;

      if (vel > 0.01) facing = 1;
      else if (vel < -0.01) facing = -1;

      // legs: a steady beat while moving, faster when running
      const moving = Math.abs(vel) > 0.02;
      let next = 0;
      if (moving) {
        frameClock += dt;
        const beat = running ? 75 : 130; // ms per sprite frame
        while (frameClock >= beat) {
          frameClock -= beat;
          step = (step + 1) % 4;
        }
        // cycle order: forward → passing → back → passing
        next = [1, 2, 3, 2][step];
      } else {
        frameClock = 0;
        step = 0;
      }
      if (next !== shown) {
        shown = next;
        setFrame(next);
      }

      // a one-pixel bounce on the passing frame, a little lean when running
      const px = w / 16;
      const bounce = next === 2 ? -px : 0;
      if (bodyRef.current) bodyRef.current.style.transform = `translateY(${bounce}px) rotate(${running && moving ? 6 : 0}deg)`;
      if (dust.current) dust.current.style.opacity = running && moving ? '1' : '0';

      const y = H * 0.82 - h;
      if (wrap.current) wrap.current.style.transform = `translate(${x}px, ${y}px)`;
      if (flip.current) flip.current.style.transform = `scaleX(${facing})`;

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - H);
      setBubble(window.scrollY < 40 ? 'start' : window.scrollY / maxScroll > 0.985 ? 'end' : '');
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      ref={wrap}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 w-16 will-change-transform sm:w-[88px]"
    >
      <AnimatePresence>
        {bubble && (
          <motion.div
            key={bubble}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0, transition: { delay: bubble === 'start' ? 2 : 0.2, duration: 0.25 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className={`pixel-bubble absolute bottom-full mb-2 w-max max-w-[12rem] px-3 py-2 font-mono text-[11px] leading-snug text-ink sm:text-xs ${
              bubble === 'end' ? 'right-0' : 'left-0'
            }`}
          >
            {bubble === 'start' ? 'Beep boop! Scroll and I’ll walk you through.' : 'Mission complete! Now say hi.'}
          </motion.div>
        )}
      </AnimatePresence>

      <div ref={flip}>
        <div ref={bodyRef} className="relative">
          <svg viewBox="0 0 16 20" shapeRendering="crispEdges" className="w-full">
            <Sprite frame={frame} blink={blink} />
          </svg>
          {/* pixel dust when running */}
          <div ref={dust} className="absolute -left-3 bottom-0 flex items-end gap-1 opacity-0 transition-opacity">
            <span className="size-2 bg-[#e6dcff]" />
            <span className="size-1.5 bg-[#ffd6ea]" />
            <span className="size-1 bg-[#d3f3e6]" />
          </div>
        </div>
      </div>
      {/* pixel shadow */}
      <div className="mx-auto mt-0.5 h-1.5 w-3/5 bg-ink/10" />
    </div>
  );
}
