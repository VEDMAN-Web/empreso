// The film: a placeholder made of photos inside a player that really works.
// It starts as a plane window and opens as you scroll. Swap the photos for a video later.
import { calm, clamp, onFrame, part, parts, smooth } from '../ticker';

const SCENES = [
  { name: 'First look', line: 'This could be the view on your way in.', glow: ['#8FE0DC', '#FFE0B0'] },
  { name: 'Your plan', line: 'Tell one advisor what you want from Dubai.', glow: ['#FFD0A6', '#A8DDE6'] },
  { name: 'Your papers', line: 'We check every paper before it goes in.', glow: ['#C5D8EE', '#D5C8F0'] },
  { name: 'Your family', line: 'Bring the people you love with you.', glow: ['#CDEBB2', '#FFE3A6'] },
  { name: 'Your home', line: 'Then come home to this.', glow: ['#F7AFC6', '#FFCB94'] },
];
const SECONDS = 6;
const LENGTH = SCENES.length * SECONDS;

export default function film(section: HTMLElement) {
  const still = calm();
  const player = part(section, '.film-player');
  const shadow = part(section, '.film-shadow');
  const frame = part(section, '.film-frame');
  const inner = part(section, '.film-inner');
  const wipe = part(section, '.film-wipe');
  const blind = part(section, '.film-blind');
  const caption = part(section, '.film-caption span');
  const clockText = part(section, '[data-clock]');
  const track = part(section, '.film-track');
  const bars = parts(section, '.film-track > i').map((el) => ({ el, share: '' }));
  const slider = part<HTMLInputElement>(section, '.film-track input');
  const preview = part(section, '.film-preview');
  const opener = part(section, '.film-open');
  const label = part(section, '.film-label');
  const photos = parts<HTMLImageElement>(section, '.film-inner > img');
  const button = (name: string) => part(section, `[data-action=${name}]`);
  const [play, mute, full] = [button('play'), button('mute'), button('full')];
  const overlays = parts(section, '.film-caption, .film-tag, .film-bar, .film-open');
  const events = new AbortController();
  const signal = events.signal;

  let t = 0;
  let started = false;
  let going = false;
  let paused = false;
  let looped = false;
  let open = 0;
  let idle = 0;
  let scene = -1;
  let second = -1;
  let previewed = -1;
  let shape = '';
  let mx = 0;
  let my = 0;
  let x = 0;
  let y = 0;

  const isFull = () => !!document.fullscreenElement;
  const lamp = (el: HTMLElement, on: boolean, yes: string, no: string) => {
    el.dataset.v = on ? '1' : '0';
    el.setAttribute('aria-label', on ? yes : no);
  };
  const sound = (on: boolean) => lamp(mute, on, 'Turn sound off', 'Turn sound on');
  const flag = (name: 'quiet' | 'dark' | 'go', on: boolean) => {
    const value = on ? '1' : '0';
    if (section.dataset[name] !== value) section.dataset[name] = value;
  };

  section.addEventListener(
    'click',
    (ev) => {
      const target = ev.target as Element;
      const action =
        target.closest<HTMLElement>('[data-action]')?.dataset.action ??
        (target.closest('.film-inner') && !target.closest('.film-bar') ? 'picture' : '');
      if (!action) return;
      if (action === 'mute') return sound(mute.dataset.v !== '1');
      if (action === 'full')
        return void (isFull()
          ? document.exitFullscreen()
          : player.requestFullscreen?.().catch(() => player.scrollIntoView({ block: 'center' })));
      const touch = (ev as PointerEvent).pointerType === 'touch';
      if (action === 'picture' && section.dataset.quiet === '1' && touch) return void (idle = 0);
      if (action === 'start' || (action === 'picture' && !started)) {
        started = true;
        paused = looped = false;
        t = 0;
        scene = -1;
        sound(true);
        play.focus({ preventScroll: true });
      } else paused = going;
      idle = 0;
    },
    { signal },
  );
  section.addEventListener(
    'pointermove',
    (ev) => {
      idle = 0;
      if (ev.pointerType === 'touch') return;
      const box = player.getBoundingClientRect();
      mx = (ev.clientX - box.left) / box.width - 0.5;
      my = (ev.clientY - box.top) / box.height - 0.5;
    },
    { signal, passive: true },
  );
  section.addEventListener('pointerleave', () => void (mx = my = 0), { signal });
  slider.addEventListener(
    'input',
    () => {
      t = Math.min(LENGTH - 0.05, Number(slider.value));
      idle = 0;
    },
    { signal },
  );
  track.addEventListener(
    'pointermove',
    (ev) => {
      const box = track.getBoundingClientRect();
      const share = clamp((ev.clientX - box.left) / box.width, 0, 0.999);
      const k = Math.floor(share * SCENES.length);
      if (k !== previewed) {
        previewed = k;
        const img = preview.firstElementChild as HTMLImageElement;
        img.srcset = photos[k].srcset;
        img.src = photos[k].src;
        preview.lastElementChild!.textContent = SCENES[k].name;
      }
      preview.style.left = `${share * 100}%`;
      preview.dataset.on = '1';
    },
    { signal, passive: true },
  );
  track.addEventListener('pointerleave', () => void (preview.dataset.on = '0'), { signal });
  document.addEventListener('fullscreenchange', () => lamp(full, isFull(), 'Leave full screen', 'Full screen'), { signal });

  /** The window grows from a rounded plane window to the full player. */
  function shapeWindow(w: number, h: number, big: boolean) {
    const key = `${open.toFixed(4)}|${w}|${h}|${big}`;
    if (key === shape) return;
    shape = key;
    const e = smooth(open, 0.12, 1);
    const shut = 0.6 * (1 - smooth(open, 0, 0.42));
    const wh = h * 0.94;
    const ww = wh * 0.7;
    const ix = ((1 - e) * (w - ww)) / 2;
    const iy = ((1 - e) * (h - wh)) / 2;
    const border = big ? 0 : 9 + (1 - e) * h * 0.04;
    const radius = big ? 0 : (w < 600 ? 20 : 26) + (1 - e) * ww * 0.36;
    frame.style.clipPath = `inset(${iy.toFixed(1)}px ${ix.toFixed(1)}px round ${radius.toFixed(1)}px)`;
    inner.style.clipPath = `inset(${(iy + border).toFixed(1)}px ${(ix + border).toFixed(1)}px round ${Math.max(0, radius - border).toFixed(1)}px)`;
    shadow.style.inset = `${iy.toFixed(1)}px ${ix.toFixed(1)}px`;
    shadow.style.borderRadius = `${radius.toFixed(1)}px`;
    player.style.transform =
      open >= 1 ? 'none' : `perspective(1300px) rotateX(${((1 - e) * 15).toFixed(2)}deg) scale(${(0.9 + e * 0.1).toFixed(4)})`;
    blind.style.transform = `translateY(${(-(1 - shut) * 103).toFixed(2)}%)`;
    blind.style.visibility = shut <= 0.001 ? 'hidden' : 'visible';
    const shown = smooth(open, 0.72, 1);
    overlays.forEach((el) => {
      el.style.opacity = shown >= 1 ? '' : String(shown);
      el.style.visibility = shown < 0.02 ? 'hidden' : '';
    });
  }

  const stop = onFrame(section, (_, delta) => {
    const ms = clamp(delta, 0, 60);
    const big = isFull();
    const vh = innerHeight;
    const box = player.getBoundingClientRect();
    const middle = box.top + box.height / 2;
    const goal = still || big || started ? 1 : smooth(-middle, -vh * 0.97, -vh * 0.64);
    open += (goal - open) * (still ? 1 : 1 - Math.exp(-ms / 110));
    if (Math.abs(goal - open) < 0.001) open = goal;
    shapeWindow(player.offsetWidth, player.offsetHeight, big);

    // plays silently by itself once it is open, and waits while it is off screen
    const seen = big || (box.bottom > vh * 0.22 && box.top < vh * 0.8);
    const run = !paused && seen && (started || (!still && open > 0.3));
    if (run !== going) {
      going = run;
      lamp(play, going, 'Pause', 'Play');
    }
    if (going) t += ms / 1000;
    if (t >= LENGTH) {
      t = 0;
      if (started) {
        started = looped = false;
        paused = true;
        label.textContent = 'Watch again';
        sound(false);
      }
    }
    idle += ms;
    flag('quiet', started && going && idle > 2600);
    flag('dark', started && going && !big);
    flag('go', started);
    x += (mx - x) * 0.08;
    y += (my - y) * 0.08;
    opener.style.transform = `translate(${(x * 46).toFixed(1)}px,${(y * 34).toFixed(1)}px)`;

    // one photo slides over the last along the slope of the logo's wings, with a gold edge
    const k = Math.floor(t / SECONDS);
    const u = t - k * SECONDS;
    const slide = (k || looped) && !still ? smooth(u, 0, 1.05) : 1;
    const edge = -16 + slide * 132;
    const before = (k + SCENES.length - 1) % SCENES.length;
    if (k) looped = true;
    photos.forEach((photo, i) => {
      const show = i === k || (i === before && slide < 1);
      photo.style.visibility = show ? 'visible' : 'hidden';
      if (!show) return;
      const age = i === k ? u : u + SECONDS;
      const side = i % 2 ? -1 : 1;
      const move = still ? 0 : 1;
      photo.style.zIndex = i === k ? '1' : '0';
      photo.style.clipPath = i === k && slide < 1 ? `polygon(0 0,${edge + 16}% 0,${edge - 16}% 100%,0 100%)` : 'none';
      photo.style.transform = `scale(${(1.07 + age * 0.014 * move).toFixed(4)}) translate3d(${(side * (age - 3) * 0.28 * move - x * 1.6).toFixed(3)}%,${(-y * 1.4).toFixed(3)}%,0)`;
    });
    wipe.style.visibility = slide > 0 && slide < 1 ? 'visible' : 'hidden';
    if (slide < 1) wipe.style.clipPath = `polygon(${edge + 15.7}% 0,${edge + 16.5}% 0,${edge - 15.5}% 100%,${edge - 16.3}% 100%)`;
    if (k !== scene) {
      scene = k;
      caption.textContent = SCENES[k].line;
      section.style.setProperty('--c1', SCENES[k].glow[0]);
      section.style.setProperty('--c2', SCENES[k].glow[1]);
      if (!still)
        caption.animate(
          [
            { opacity: 0, transform: 'translateY(26px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 700, delay: 320, easing: 'cubic-bezier(.2,.85,.2,1)', fill: 'backwards' },
        );
    }
    bars.forEach((bar, i) => {
      const share = clamp(t / SECONDS - i).toFixed(3);
      if (bar.share !== share) bar.el.style.setProperty('--q', (bar.share = share));
    });
    const now = Math.floor(t);
    if (now !== second) {
      second = now;
      const text = `0:${String(now).padStart(2, '0')}`;
      clockText.textContent = text;
      slider.value = String(t);
      slider.setAttribute('aria-valuetext', `${text}, ${SCENES[k].name}`);
    }
  });
  return () => {
    stop();
    events.abort();
  };
}
