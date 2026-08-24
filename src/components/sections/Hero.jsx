import Sticker from '../ui/Sticker.jsx';

export default function Hero() {
  return (
    <section className="hero has-sticker-layer" id="home">
      <div className="wrap" style={{ position: 'relative' }}>
        {/* Female Wow Sticker - Top Right Corner Accent */}
        <Sticker
          id="female_woww"
          animation="float"
          size={120}
          style={{ position: 'absolute', top: '-25px', right: '10px', zIndex: 15 }}
          alt="Female wow starry eyes sticker"
        />

        <div className="hero-grid">
          <div className="hero-content" style={{ position: 'relative' }}>
            <div className="eyebrow hero-eyebrow hero-anim-1">A CAFÉ WITH FIVE SIDES</div>
            <h1 className="hero-title">
              <span className="hero-title-line hero-anim-2">CAFFEINE</span>
              <span className="hero-title-line hero-anim-3">-TAGON</span>
            </h1>
            <p className="hero-tagline hero-anim-4">Five Sides. One Perfect Brew.</p>
            <p className="hero-sub hero-anim-5">
              Your cozy corner for coffee, conversations, creativity, and everything in between.
            </p>
            <div className="hero-ctas hero-anim-6" style={{ position: 'relative' }}>
              <a href="#menu" className="btn btn-primary">
                <span>Explore Menu</span>
              </a>
              <a href="#menu" className="btn btn-outline">
                <span>Order Now</span>
              </a>

              {/* Male Yum Yum Sticker - Positioned cleanly in the left margin to avoid overlapping CTA buttons */}
              <Sticker
                id="male_yum_yum"
                animation="bounce"
                size={105}
                className="sticker-hero-cta"
                style={{ position: 'absolute', bottom: '-15px', left: '-105px', zIndex: 15 }}
                alt="Male cookie biter sticker"
              />
            </div>
          </div>
          <div className="hero-art hero-anim-art" style={{ position: 'relative' }}>
            <div className="hero-art-frame">
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=900&auto=format&fit=crop"
                alt="Latte art in a warm cup at Caffeine-tagon"
                className="hero-art-img"
              />
            </div>
            <div className="hero-pentagon-trace" aria-hidden="true" />
            <div className="hero-badge hero-anim-badge">
              Est. corner for
              <br />
              <b>Five</b>
              <br />
              coffee moments
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}





