import Sticker from '../ui/Sticker.jsx';

export default function MissionVision() {
  return (
    <section id="mv" className="has-sticker-layer">
      <div className="wrap" style={{ position: 'relative' }}>
        <Sticker
          id="female_mmm"
          animation="rotate"
          size={130}
          className="sticker-mv-center"
          alt="Female drinking iced coffee sticker"
        />

        <div className="sec-head reveal" style={{ marginBottom: 44 }}>
          <div>
            <div className="eyebrow">What drives us</div>
            <h2>Mission &amp; Vision</h2>
          </div>
        </div>
        <div className="mv-wrap reveal-stagger">
          <div className="mv-card reveal-card" style={{ '--card-idx': 0 }}>
            <div className="side-num">01</div>
            <h3>Our Mission</h3>
            <p>
              To serve quality coffee, delicious food, and meaningful experiences in a warm and
              welcoming space where people can connect, create, relax, and feel at home.
            </p>
          </div>
          <div className="mv-divider reveal-scale">
            <span className="mark" />
          </div>
          <div className="mv-card reveal-card" style={{ '--card-idx': 1 }}>
            <div className="side-num">02</div>
            <h3>Our Vision</h3>
            <p>
              To become a beloved community café known for great coffee, thoughtful experiences, and a
              welcoming atmosphere that brings people together — one cup, one conversation, and one
              moment at a time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}



