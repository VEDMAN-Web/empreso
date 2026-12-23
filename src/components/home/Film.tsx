import { Img } from '@/components/ui/Img';
import { Scene } from '@/components/ui/Scene';
import { Words } from '@/components/ui/Words';

export function Film() {
  return (
    <Scene name="film" className="film" id="film" data-go="0" aria-label="Film about moving to Dubai">
      <div className="film-glow" aria-hidden>
        <i></i>
        <i></i>
      </div>
      <div className="film-dots" aria-hidden></div>
      <div className="wrap">
        <div className="film-head">
          <Words as="h2">See your move before you make it</Words>
          <p>Thirty seconds, from first call to front door.</p>
        </div>
        <div className="film-player">
          <div className="film-shadow" aria-hidden></div>
          <div className="film-frame" aria-hidden></div>
          <div className="film-inner">
            <Img name="film-first-look" alt="" draggable={false} sizes="(max-width: 1300px) 100vw, 1240px" />
            <Img name="advisor-meeting" alt="" draggable={false} sizes="(max-width: 1300px) 100vw, 1240px" />
            <Img name="signing-papers" alt="" draggable={false} sizes="(max-width: 1300px) 100vw, 1240px" />
            <Img name="film-family" alt="" draggable={false} sizes="(max-width: 1300px) 100vw, 1240px" />
            <Img name="marina-dusk" alt="" draggable={false} sizes="(max-width: 1300px) 100vw, 1240px" />
            <div className="film-wipe" aria-hidden></div>
            <div className="film-shade" aria-hidden></div>
            <span className="film-tag">Placeholder film</span>
            <p className="film-caption">
              <span>This could be the view on your way in.</span>
            </p>
            <div className="film-bar">
              <button className="film-btn" type="button" data-action="play" data-v="0" aria-label="Play">
                <svg width="1.5rem" height="1.5rem" viewBox="0 0 24 24" aria-hidden>
                  <g data-ic="0">
                    <path className="so" d="M8 5.5v13l10.5-6.5z"></path>
                  </g>
                  <g data-ic="1">
                    <path d="M8.5 6v12M15.5 6v12" style={{ strokeWidth: 3.6 }}></path>
                  </g>
                </svg>
              </button>
              <span className="film-time">
                <b data-clock="1" style={{ fontWeight: 700 }}>
                  0:00
                </b>
                <span> / 0:30</span>
              </span>
              <div className="film-track">
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <input type="range" min="0" max="30" step="0.1" defaultValue="0" aria-label="Film position" />
                <div className="film-preview" aria-hidden>
                  <Img name="film-first-look" alt="" sizes="160px" />
                  <b>First look</b>
                </div>
              </div>
              <button className="film-btn" type="button" data-action="mute" data-v="0" aria-label="Turn sound on">
                <svg width="1.4375rem" height="1.4375rem" viewBox="0 0 24 24" aria-hidden>
                  <g data-ic="0">
                    <path className="so" d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"></path>
                    <path d="M16 9.5l5 5M21 9.5l-5 5"></path>
                  </g>
                  <g data-ic="1">
                    <path className="so" d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"></path>
                    <path d="M15.5 9.2a4 4 0 010 5.6M18.3 6.8a7.5 7.5 0 010 10.4"></path>
                  </g>
                </svg>
              </button>
              <button className="film-btn" type="button" data-action="full" data-v="0" aria-label="Full screen">
                <svg width="1.375rem" height="1.375rem" viewBox="0 0 24 24" aria-hidden>
                  <g data-ic="0">
                    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"></path>
                  </g>
                  <g data-ic="1">
                    <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"></path>
                  </g>
                </svg>
              </button>
            </div>
            <div className="film-open">
              <button className="film-play" type="button" data-action="start" aria-label="Watch the film, 30 seconds">
                <svg width="2.25rem" height="2.25rem" viewBox="0 0 24 24" aria-hidden>
                  <path fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" d="M7 5v14l11.5-7z"></path>
                </svg>
              </button>
              <span className="film-label" aria-hidden>
                Watch the film
              </span>
            </div>
            <div className="film-blind" aria-hidden></div>
          </div>
        </div>
      </div>
    </Scene>
  );
}
