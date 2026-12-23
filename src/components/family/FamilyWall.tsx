import { Img } from '@/components/ui/Img';
import { TickMark } from '@/components/ui/Icons';
import { css } from '@/lib/css';

export function FamilyWall() {
  return (
    <div className="hero-art family-wall">
      <div className="flip-tile big" style={css({ '--dl': '0.3s', '--tn': '1.5s' })}>
        <div className="flip-inner">
          <span>
            <Img name="family-dubai-beach" alt="Family of four walking on a Dubai beach near the Palm" style={css({ '--at': '60% 62%' })} />
          </span>
          <span>
            <Img name="family-park" alt="Parents laughing with their son and daughter in a park" style={css({ '--at': '50% 40%' })} />
          </span>
        </div>
        <span className="family-caption glass">
          <i>
            <TickMark size={13} />
          </i>
          The whole family
        </span>
      </div>
      <div className="flip-tile" style={css({ '--dl': '0.45s', '--tn': '3.6s' })}>
        <div className="flip-inner">
          <span>
            <Img name="father-baby" alt="Father holding his baby daughter" style={css({ '--at': '50% 62%' })} />
          </span>
          <span>
            <Img
              name="parents-lifting-toddler"
              alt="Father lifting his toddler while her mother reaches up"
              style={css({ '--at': '50% 40%' })}
            />
          </span>
        </div>
        <span className="family-caption glass">
          <i>
            <TickMark size={13} />
          </i>
          Your children
        </span>
      </div>
      <div className="flip-tile" style={css({ '--dl': '0.6s', '--tn': '5.6s' })}>
        <div className="flip-inner">
          <span>
            <Img name="father-daughters" alt="Father hugged by his two daughters" style={css({ '--at': '50% 25%' })} />
          </span>
          <span>
            <Img
              name="parents-children-forest"
              alt="Mother and father sitting outdoors with their children"
              style={css({ '--at': '50% 30%' })}
            />
          </span>
        </div>
        <span className="family-caption glass">
          <i>
            <TickMark size={13} />
          </i>
          Your parents
        </span>
      </div>
    </div>
  );
}
