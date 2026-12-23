import { Guilloche } from '@/components/ui/Icons';

export function YearsCard() {
  return (
    <div className="years-card" data-reveal="1">
      <Guilloche />
      <div className="years-head">
        <b>5 years</b>
        <span>
          You are your own sponsor.
          <br />
          Then you can renew.
        </span>
      </div>
      <span className="years-label">Your Green Visa</span>
      <div className="years-track" aria-hidden>
        <i></i>
        <div className="years-plane">
          <svg viewBox="-68 -68 136 136">
            <path
              fill="url(#pR)"
              d="M4 -14C16 -8 40 10 62 26C64 28 64.5 32 64 35L60 34C42 25 22 18 4 17ZM3 38C10 41 18 47 25 53C26.5 54.5 26.5 57 26 59C18 55.5 10 53 3 52Z"
            ></path>
            <path
              fill="url(#pL)"
              d="M-4 -14C-16 -8 -40 10 -62 26C-64 28 -64.5 32 -64 35L-60 34C-42 25 -22 18 -4 17ZM-3 38C-10 41 -18 47 -25 53C-26.5 54.5 -26.5 57 -26 59C-18 55.5 -10 53 -3 52Z"
            ></path>
            <path
              fill="url(#pB)"
              d="M0 -64C5 -62 8.5 -52 8.5 -40L8.5 26C8.5 42 5 54 1.8 62L-1.8 62C-5 54 -8.5 42 -8.5 26L-8.5 -40C-8.5 -52 -5 -62 0 -64Z"
            ></path>
          </svg>
        </div>
      </div>
      <div className="years-scale" aria-hidden>
        <span>Year 1</span>
        <span>Year 2</span>
        <span>Year 3</span>
        <span>Year 4</span>
        <span>Year 5</span>
      </div>
      <span className="years-label">Your work can change, for example</span>
      <div className="years-jobs">
        <span>First job</span>
        <span>New job</span>
        <span>Next job</span>
      </div>
    </div>
  );
}
