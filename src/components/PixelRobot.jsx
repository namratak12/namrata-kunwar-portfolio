// The pixel robot that walks across the screen and talks when clicked. Its lines are in CLICK_LINES.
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
  const f = FRAMES[frame] ?? FRAMES[0];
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

// What the robot says each time it is clicked (in this order, then it starts over).
const CLICK_LINES = [
  'Beep! I’m Namrata’s helper bot.',
  'Fun fact: Namrata is from Nepal.',
  'Namrata turns ideas into code.',
  'Boop! That tickles.',
  'Want to say hi? Press “Contact Me”.',
];

export default function PixelRobot() {
  const wrap = useRef(null);
  const flip = useRef(null);
  const bodyRef = useRef(null);
  const dust = useRef(null);
  const [frame, setFrame] = useState(0);
  const [blink, setBlink] = useState(false);
  const [bubble, setBubble] = useState('start'); // 'start' | 'end' | ''
  const [said, setSaid] = useState(null); // { text, id } after a click
  const lineIndex = useRef(0);
  const talkUntil = useRef(0); // it stops briefly when clicked
  const hopUntil = useRef(0);
  const sayTimer = useRef();

  const onClick = () => {
    const text = CLICK_LINES[lineIndex.current % CLICK_LINES.length];
    lineIndex.current += 1;
    setSaid({ text, id: lineIndex.current });
    const now = performance.now();
    talkUntil.current = now + 700; // only a short stop, then it keeps walking while it talks
    hopUntil.current = now + 260;
    clearTimeout(sayTimer.current);
    sayTimer.current = setTimeout(() => setSaid(null), 3200);
  };
  useEffect(() => () => clearTimeout(sayTimer.current), []);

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
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const SPEED = 0.05; // px per ms (~50 px/s): a slow, calm walk
    const PAUSE = 600; // ms it waits off screen before turning around
    let x = 12;
    let dir = 1;
    let pause = 0;
    let travelled = 0;
    let lastT = performance.now();
    let raf = 0;
    let shown = -1;

    const tick = (now) => {
      // the first frame's timestamp can be slightly earlier than lastT, so never let time run backwards
      const dt = Math.min(48, Math.max(0, now - lastT));
      lastT = now;
      const W = window.innerWidth;
      const H = window.innerHeight;
      const w = width();
      const h = w * (20 / 16);
      // edge to edge: it walks right off one side of the screen, turns, and walks back in
      const left = -w - 8;
      const right = W + 8;

      // Walks on its own, all the way across the screen and back.
      let moving = false;
      if (!reduce && now >= talkUntil.current) {
        if (pause > 0) {
          pause -= dt;
          if (pause <= 0) dir = -dir; // turn around after the pause
        } else {
          x += dir * SPEED * dt;
          travelled += SPEED * dt;
          moving = true;
          if (x >= right) {
            x = right;
            pause = PAUSE;
          } else if (x <= left) {
            x = left;
            pause = PAUSE;
          }
        }
      }
      x = Math.min(Math.max(x, left), Math.max(left, right));

      // legs step in time with the distance walked, so the feet never slide
      const stride = w * 0.09; // px walked per sprite frame
      const next = moving ? [1, 2, 3, 2][Math.max(0, Math.floor(travelled / stride)) % 4] : 0;
      if (next !== shown) {
        shown = next;
        setFrame(next);
      }

      // a one-pixel bounce on the passing frame
      const px = w / 16;
      const hop = now < hopUntil.current ? -px * 4 : 0; // a little jump when clicked
      if (bodyRef.current) bodyRef.current.style.transform = `translateY(${(next === 2 ? -px : 0) + hop}px)`;
      if (dust.current) dust.current.style.opacity = '0';
      const facing = dir;

      const y = H * 0.82 - h;
      if (wrap.current) wrap.current.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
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
      className="pointer-events-none fixed left-0 top-0 z-30 w-16 will-change-transform sm:w-[88px]"
    >
      <AnimatePresence>
        {(said || bubble) && (
          <motion.div
            key={said ? `said-${said.id}` : bubble}
            role="status"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0, transition: { delay: !said && bubble === 'start' ? 2 : 0, duration: 0.2 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className={`pixel-bubble absolute bottom-full mb-2 w-max max-w-[12rem] px-3 py-2 font-mono text-[11px] leading-snug text-black sm:text-xs ${
              !said && bubble === 'end' ? 'right-0' : 'left-0'
            }`}
          >
            {said ? said.text : bubble === 'start' ? 'Beep boop! Welcome to Namrata’s portfolio. Click me!' : 'Mission complete! Now say hi.'}
          </motion.div>
        )}
      </AnimatePresence>

      <div ref={flip}>
        <button
          ref={bodyRef}
          type="button"
          onClick={onClick}
          aria-label="Talk to the robot"
          title="Click me!"
          className="pointer-events-auto relative block w-full cursor-pointer"
        >
          <svg viewBox="0 0 16 20" shapeRendering="crispEdges" className="w-full" aria-hidden="true">
            <Sprite frame={frame} blink={blink} />
          </svg>
          {/* pixel dust when running */}
          <div ref={dust} className="absolute -left-3 bottom-0 flex items-end gap-1 opacity-0 transition-opacity">
            <span className="size-2 bg-[#e6dcff]" />
            <span className="size-1.5 bg-[#ffd6ea]" />
            <span className="size-1 bg-[#d3f3e6]" />
          </div>
        </button>
      </div>
      {/* pixel shadow */}
      <div aria-hidden="true" className="mx-auto mt-0.5 h-1.5 w-3/5 bg-ink/10" />
    </div>
  );
}
