// The film player: plays with sound, seeks, mutes, goes full screen, and stops when you scroll away.
import { FILM } from '@/content/film';
import { clamp, part, parts } from '../ticker';

type PhoneVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

export default function film(section: HTMLElement) {
  const player = part(section, '.film-player');
  const video = part<PhoneVideo>(section, 'video');
  const slider = part<HTMLInputElement>(section, '.film-track input');
  const track = part(section, '.film-track');
  const chapter = part(section, '.film-chapter');
  const clock = part(section, '[data-clock]');
  const label = part(section, '.film-label');
  const bars = parts(section, '.film-track > i').map((el) => ({ el, from: Number(el.dataset.from), to: Number(el.dataset.to) }));
  const [play, mute, full] = ['play', 'mute', 'full'].map((name) => part(section, `[data-action=${name}]`));
  const events = new AbortController();
  const { signal } = events;
  let quiet = 0;
  let raf = 0;

  const lamp = (el: HTMLElement, on: boolean, yes: string, no: string) => {
    el.dataset.v = on ? '1' : '0';
    el.setAttribute('aria-label', on ? yes : no);
  };
  const flag = (name: 'go' | 'quiet' | 'wait', on: boolean) => {
    if (on) player.dataset[name] = '1';
    else delete player.dataset[name];
  };
  const isFull = () => document.fullscreenElement === player;

  /** Android turns the film sideways in full screen. Computers and iPhones do not offer this. */
  const sideways = () => {
    const turn = screen.orientation as ScreenOrientation & { lock?: (to: string) => Promise<void> };
    turn?.lock?.('landscape').catch(() => {});
  };

  /** The buttons step aside while the film plays, and come back with the mouse or a tap. */
  const wake = () => {
    clearTimeout(quiet);
    flag('quiet', false);
    quiet = window.setTimeout(() => flag('quiet', !video.paused), 2200);
  };
  const start = () => {
    flag('go', true);
    flag('wait', video.readyState < 3);
    video.play().catch(() => flag('wait', false));
    wake();
  };
  const toggle = () => (video.paused ? start() : video.pause());

  const show = () => {
    const t = video.currentTime;
    bars.forEach(({ el, from, to }) => el.style.setProperty('--q', clamp((t - from) / (to - from)).toFixed(4)));
    const text = `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
    if (clock.textContent !== text) {
      clock.textContent = text;
      slider.setAttribute('aria-valuetext', text);
    }
    slider.value = String(t);
  };
  const run = () => {
    show();
    if (!video.paused) raf = requestAnimationFrame(run);
  };

  section.addEventListener(
    'click',
    (ev) => {
      const target = ev.target as Element;
      const action = target.closest<HTMLElement>('[data-action]')?.dataset.action;
      if (action === 'mute') {
        video.muted = !video.muted;
      } else if (action === 'full') {
        if (isFull()) document.exitFullscreen();
        else if (player.requestFullscreen) player.requestFullscreen().then(sideways, () => {});
        else video.webkitEnterFullscreen?.();
      } else if (action) toggle();
      else if (target.closest('.film-player') && !target.closest('.film-bar')) {
        // on a phone the first tap only brings the buttons back
        if (player.dataset.quiet && (ev as PointerEvent).pointerType === 'touch') return wake();
        toggle();
      }
    },
    { signal },
  );
  player.addEventListener('pointermove', (ev) => ev.pointerType !== 'touch' && player.dataset.go && wake(), { signal, passive: true });
  slider.addEventListener(
    'input',
    () => {
      video.currentTime = Math.min(Number(slider.value), FILM.seconds - 0.2);
      show();
      wake();
    },
    { signal },
  );
  track.addEventListener(
    'pointermove',
    (ev) => {
      const box = track.getBoundingClientRect();
      const share = clamp((ev.clientX - box.left) / box.width);
      chapter.textContent = FILM.chapters.findLast(({ from }) => share * FILM.seconds >= from)!.name;
      chapter.style.left = `${clamp(share, 0.06, 0.94) * 100}%`;
    },
    { signal, passive: true },
  );

  const on = (name: keyof HTMLVideoElementEventMap, run: () => void) => video.addEventListener(name, run, { signal });
  on('play', () => {
    lamp(play, true, 'Pause', 'Play');
    raf = requestAnimationFrame(run);
  });
  on('pause', () => {
    lamp(play, false, 'Pause', 'Play');
    wake();
  });
  on('waiting', () => flag('wait', true));
  on('playing', () => flag('wait', false));
  on('canplay', () => flag('wait', false));
  on('seeked', show);
  on('volumechange', () => lamp(mute, !video.muted, 'Turn sound off', 'Turn sound on'));
  on('ended', () => {
    if (isFull()) document.exitFullscreen();
    label.textContent = 'Watch again';
    flag('go', false);
    video.currentTime = 0;
  });
  document.addEventListener('fullscreenchange', () => lamp(full, isFull(), 'Leave full screen', 'Full screen'), { signal });

  const away = new IntersectionObserver(([entry]) => !entry.isIntersecting && !isFull() && video.pause(), { threshold: 0.2 });
  away.observe(player);
  return () => {
    events.abort();
    away.disconnect();
    clearTimeout(quiet);
    cancelAnimationFrame(raf);
    video.pause();
  };
}
