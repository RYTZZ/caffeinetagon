import Sticker from '../ui/Sticker.jsx';

export default function About() {
  return (
    <section id="about" className="has-sticker-layer" style={{ background: 'var(--cream)' }}>
      <div className="wrap" style={{ position: 'relative' }}>
        <Sticker
          id="male_aah"
          animation="pulse"
          size={135}
          className="sticker-about-accent"
          alt="Male holding coffee mug sticker"
        />

        <div className="about-grid">
          <div className="about-img reveal-mask">
            <div className="about-img-frame">
              <img
                src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=900&auto=format&fit=crop"
                alt="Cozy interior of Caffeine-tagon café"
                loading="lazy"
              />
            </div>
            <div className="about-chip pentagon-outline reveal-scale">
              <div className="side-num">05</div>
              <p>Five sides. Five feelings. One café.</p>
            </div>
          </div>
          <div className="about-copy reveal">
            <div className="eyebrow">More than just coffee</div>
            <h2>A shape built for staying awhile</h2>
            <p>
              Caffeine-tagon is a café inspired by the simple shape of a pentagon and the energy that
              comes from a great cup of coffee.
            </p>
            <p>We created a space where people can relax, connect, study, create, and simply enjoy the moment.</p>
            <p>
              Whether you're here for your morning caffeine fix, a quick snack with friends, or a quiet
              afternoon to yourself, Caffeine-tagon is your place to slow down and stay awhile.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}




