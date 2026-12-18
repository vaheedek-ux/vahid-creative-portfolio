
import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ArrowDown,
  Plus,
  X,
  Volume2,
  VolumeX,
  MoveUpRight
} from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    n: '01',
    title: 'LANDSCAPE STUDY',
    type: 'PHOTOGRAPHY',
    year: '2026',
    desc: 'A visual exploration through landscape and atmosphere.',
    img: '/images/landscape-photo.png'
  },
  {
    n: '02',
    title: 'EVENT / DESIGN',
    type: 'PROGRAMME POSTER',
    year: '2026',
    desc: 'A creative poster design for a special programme.',
    img: '/images/workshop-poster.png'
  },
  {
    n: '03',
    title: 'TYPE EXPERIMENT',
    type: 'YELLOW TYPOGRAPHY',
    year: '2026',
    desc: 'A creative exploration of lettering, colour and form.',
    img: '/images/typography-yellow.png'
  },
  {
    n: '04',
    title: 'LETTERING STUDY',
    type: 'GREEN TYPOGRAPHY',
    year: '2026',
    desc: 'Expressive lettering and experimental visual composition.',
    img: '/images/typography-green.png'
  }
];

const experiments = [
  ['01', 'FORM IN MOTION', 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=900&q=85'],
  ['02', 'CHROMATIC NOISE', 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=900&q=85'],
  ['03', 'SOFT GEOMETRY', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85']
];

const skills = [
  'GRAPHIC DESIGN',
  'ART DIRECTION',
  'TYPOGRAPHY',
  'UI / UX DESIGN',
  'VIDEO EDITING',
  'VISUAL STORYTELLING',
  'BRANDING',
  'ILLUSTRATION'
];


function App() {
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menu, setMenu] = useState(false);
  const [sound, setSound] = useState(false);
  const heroRef = useRef(null);
    // CINEMATIC HERO MOUSE INTERACTION
  const handleHeroMove = (e) => {
    const hero = e.currentTarget;
    const rect = hero.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    hero.style.setProperty('--hero-x', `${x * 28}px`);
    hero.style.setProperty('--hero-y', `${y * 28}px`);
    hero.style.setProperty('--hero-rx', `${y * -3}deg`);
    hero.style.setProperty('--hero-ry', `${x * 3}deg`);
  };

  const resetHeroMove = (e) => {
    const hero = e.currentTarget;

    hero.style.setProperty('--hero-x', '0px');
    hero.style.setProperty('--hero-y', '0px');
    hero.style.setProperty('--hero-rx', '0deg');
    hero.style.setProperty('--hero-ry', '0deg');
  };

  // PLAYGROUND INTERACTION
  const handlePlayMove = (e) => {
    const stage = e.currentTarget;
    const rect = stage.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    stage.style.setProperty('--move-x', `${(x - 0.5) * 90}px`);
    stage.style.setProperty('--move-y', `${(y - 0.5) * 90}px`);
    stage.style.setProperty('--rotate-x', `${(0.5 - y) * 55}deg`);
    stage.style.setProperty('--rotate-y', `${(x - 0.5) * 70}deg`);
    stage.style.setProperty('--skew-x', `${(x - 0.5) * 12}deg`);
  };

  const resetPlayMove = (e) => {
    const stage = e.currentTarget;

    stage.style.setProperty('--move-x', '0px');
    stage.style.setProperty('--move-y', '0px');
    stage.style.setProperty('--rotate-x', '-20deg');
    stage.style.setProperty('--rotate-y', '35deg');
    stage.style.setProperty('--skew-x', '0deg');
  };

  // PRELOADER
  useEffect(() => {
    let value = 0;

    const timer = setInterval(() => {
      value = Math.min(100, value + 5);
      setProgress(value);

      if (value >= 100) {
        clearInterval(timer);
        setTimeout(() => setLoaded(true), 400);
      }
    }, 45);

    return () => clearInterval(timer);
  }, []);


  useEffect(() => {
    if (!loaded) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-kicker, .hero-location', {
        y: 25,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out'
      });

      gsap.from('.hero-title span', {
        yPercent: 110,
        opacity: 0,
        stagger: 0.13,
        duration: 1.3,
        ease: 'power4.out',
        delay: 0.2
      });

      gsap.from('.hero-portrait-wrap', {
        scale: 0.88,
        opacity: 0,
        duration: 1.4,
        ease: 'power3.out',
        delay: 0.3
      });

      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 65,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%'
          }
        });
      });

      gsap.utils.toArray('.project-card').forEach((card) => {
        gsap.from(card, {
          y: 80,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%'
          }
        });
      });
    });

    return () => ctx.revert();
  }, [loaded]);

  useEffect(() => {
    const move = (event) => {
      if (!heroRef.current) return;

      const rect = heroRef.current.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (event.clientY - rect.top - rect.height / 2) / rect.height;

      heroRef.current.style.setProperty('--mouse-x', x);
      heroRef.current.style.setProperty('--mouse-y', y);
    };

    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menu]);

  const go = (id) => {
    setMenu(false);
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  return (
    <>
      {/* PRELOADER */}
      <div className={`loader ${loaded ? 'loader-hidden' : ''}`}>
        <div className="loader-top">
          <span>VAHID® — CREATIVE PORTFOLIO</span>
          <span>2026 / INDIA</span>
        </div>

        <div className="loader-main">
          <h1>V<span>.</span></h1>
          <div className="loader-status">
            <span>BUILDING EXPERIENCE</span>
            <span>{String(progress).padStart(3, '0')}%</span>
          </div>
          <div className="loader-line">
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="loader-bottom">
          <span>INDEPENDENT CREATIVE</span>
          <span>PLEASE WAIT</span>
        </div>
      </div>

   
      {/* EDITORIAL NAVIGATION */}
      <header className="reference-nav">
        <a className="reference-brand" href="#home" onClick={(e) => {
          e.preventDefault();
          go('home');
        }}>
          <span className="reference-symbol">△</span>
          VAHID<span className="brand-reg">®</span>
        </a>

        <button className="reference-sound" onClick={() => setSound(!sound)}>
          SOUND — <strong>{sound ? 'ON' : 'OFF'}</strong>
          {sound ? <Volume2 size={14} /> : <VolumeX size={14} />}
        </button>

        <div className="reference-time">
          KERALA, INDIA<br />
          INDEPENDENT CREATIVE
        </div>

        <div className="reference-coordinate">
          VISUAL ARTIST<br />
          GRAPHIC DESIGNER
        </div>

        <button className="reference-menu-button" onClick={() => setMenu(true)}>
          MENU <Plus size={16} />
        </button>
      </header>

      {/* FULLSCREEN MENU */}
      <div className={`menu-overlay ${menu ? 'menu-active' : ''}`}>
        <div className="menu-top">
          <span>VAHID® / INDEX</span>
          <button onClick={() => setMenu(false)}>
            CLOSE <X size={20} />
          </button>
        </div>

        <nav className="menu-links">
          {[
            ['01', 'HOME'],
            ['02', 'ABOUT'],
            ['03', 'WORK'],
            ['04', 'EXPERIMENTS'],
            ['05', 'TOOLKIT'],
            ['06', 'CONTACT']
          ].map(([number, label]) => (
            <button key={label} onClick={() => go(label.toLowerCase())}>
              <small>{number}</small>
              <span>{label}</span>
              <ArrowUpRight />
            </button>
          ))}
        </nav>

        <div className="menu-bottom">
          <span>DESIGNER / ARTIST / CREATIVE</span>
          <span>© 2026 VAHID</span>
        </div>
      </div>

      <main>
        {/* NEW CINEMATIC HERO */}
       <section
  className="hero-new reference-hero"
  id="home"
  ref={heroRef}
  onPointerMove={handleHeroMove}
  onPointerLeave={resetHeroMove}
>

          <div className="reference-grid">
            <span className="grid-line grid-line-1" />
            <span className="grid-line grid-line-2" />
            <span className="grid-line grid-line-3" />
            <span className="grid-line grid-line-4" />
          </div>

          <div className="reference-meta-left">
            <span>01 — PORTFOLIO</span>
            <span>2026</span>
            <span>VAHID / INDIA</span>
          </div>

          <div className="reference-intro">
            I'm a multidisciplinary creative passionate about
            <em> visual art </em> and
            <strong> design.</strong> I explore ideas through
            imagery, typography and digital experiences.
          </div>

          <div className="hero-portrait-wrap reference-portrait">
            <img
              src="/images/hero-portrait.png"
              alt="Muhammed Abdul Vahid"
            />
            <span className="portrait-caption">
              MUHAMMED ABDUL VAHID / 001
            </span>
            <span className="portrait-mark">VA®</span>
          </div>

          <div className="reference-role">
            VISUAL ARTIST / DESIGNER
          </div>

          <div className="hero-title reference-title">
            <span>MUHAMMED</span>
            <span className="hero-title-second">
              ABDUL VAHID<span className="hero-star">✳</span>
            </span>
          </div>

          <div className="reference-bottom-left">
            <span>KERALA, INDIA</span>
            <span>GRAPHIC DESIGN / UI UX / VIDEO</span>
          </div>

          <div className="reference-side">
            <span>CREATIVE PORTFOLIO</span>
            <span>SCROLL DOWN ↓</span>
          </div>

          <button className="hero-scroll reference-scroll" onClick={() => go('about')}>
            EXPLORE <ArrowDown size={16} />
          </button>

          <span className="reference-corner">© VAHID 2026</span>
        </section>


        {/* ABOUT */}
        <section className="about-new section-pad" id="about">
          <div className="section-label">
            <span>01 / ABOUT ME</span>
            <span>A CREATIVE POINT OF VIEW</span>
          </div>

          <div className="about-heading" data-reveal>
            <p className="eyebrow">HELLO, I'M VAHID</p>
            <h2>
              I MAKE<br />
              <em>VISUALS</em> MATTER.
            </h2>
          </div>

          <div className="about-layout">
            <div className="about-photo" data-reveal>
              <img src="/images/hero-portrait.png" alt="Vahid portrait" />
              <span>CREATIVE PRACTICE / 001</span>
            </div>

            <div className="about-text" data-reveal>
              <span className="about-index">A LITTLE ABOUT ME —</span>
              <p>
                I'm a visual artist and multidisciplinary designer exploring
                the space between <strong>form, feeling and function.</strong>
              </p>
              <p>
                From identity systems and expressive typography to digital
                experiences and moving images, I build visual worlds with
                intention, curiosity and a little bit of the unexpected.
              </p>
              <p className="about-quote">
                GOOD DESIGN DOESN'T JUST LOOK DIFFERENT. IT MAKES YOU LOOK AGAIN.
              </p>
              <button className="text-link" onClick={() => go('contact')}>
                LET'S CREATE SOMETHING <ArrowUpRight size={17} />
              </button>
            </div>
          </div>
        </section>

        {/* SELECTED WORK */}
        <section className="work-new section-pad" id="work">
          <div className="section-label">
            <span>02 / SELECTED WORK</span>
            <span>MY VISUAL COLLECTION</span>
          </div>

          <div className="work-heading" data-reveal>
            <h2>
              SELECTED<br />
              <em>WORKS.</em>
            </h2>
            <p>
              A collection of visual explorations, typography,
              photography and creative design.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article
                className={`project-card project-card-${index + 1}`}
                key={project.n}
              >
                <div className="project-topline">
                  <span>{project.n} / 04</span>
                  <span>{project.type}</span>
                </div>

                <div className="project-visual">
                  <img src={project.img} alt={project.title} loading="lazy" />
                  <span className="project-open">
                    <ArrowUpRight size={25} />
                  </span>
                  <span className="project-image-number">{project.n}</span>
                </div>

                <div className="project-details">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.desc}</p>
                  </div>
                  <span>{project.year} ↗</span>
                </div>
              </article>
            ))}
          </div>

          <div className="work-footer">
            <span>FOUR PROJECTS / ONE CREATIVE MIND</span>
            <span>04 — 04</span>
          </div>
        </section>

      
{/* PLAYGROUND */}
<section className="playground-new section-pad" id="experiments">
  <div className="section-label">
    <span>03 / CREATIVE PLAYGROUND</span>
    <span>INTERACTION / TYPE / MOTION</span>
  </div>

  <div className="playground-heading" data-reveal>
    <h2>
      PLAY WITH<br />
      <em>THE UNEXPECTED.</em>
    </h2>
    <p>
      A digital space where interaction, typography and motion
      come together. No rules. Just experiments.
    </p>
  </div>

  <div className="playground-grid">

    {/* INTERACTIVE PLAYGROUND */}
    <div className="play-card play-interactive">
      <div className="play-card-label">
        <span>01 / INTERACTION</span>
        <span>MOVE YOUR CURSOR</span>
      </div>

    <div className="interactive-stage"
  onPointerMove={handlePlayMove}
  onPointerLeave={resetPlayMove}>
        <div className="interactive-orb"></div>
        <div className="interactive-cross">✳</div>
        <h3>PLAY<br />WITH<br /><span>SPACE.</span></h3>
        <div className="stage-coordinates">X — 001 / Y — 002</div>
      </div>

      <div className="play-card-footer">
        <b>INTERACTIVE PLAYGROUND</b>
        <span>CURSOR EXPERIMENT</span>
      </div>
    </div>

    {/* TYPOGRAPHY LAB */}
    <div className="play-card play-type">
      <div className="play-card-label">
        <span>02 / TYPOGRAPHY</span>
        <span>HOVER TO DISTORT</span>
      </div>

     <div className="type-stage"
  onPointerMove={handlePlayMove}
  onPointerLeave={resetPlayMove}>
        <span className="type-small">WORDS HAVE ENERGY</span>
        <h3 className="kinetic-type">
          TYPE<span>IS</span><br />ALIVE<span>!</span>
        </h3>
        <div className="type-bottom">
          <span>FORM / RHYTHM / EXPRESSION</span>
          <span>2026</span>
        </div>
      </div>

      <div className="play-card-footer">
        <b>TYPOGRAPHY LAB</b>
        <span>KINETIC LETTERING</span>
      </div>
    </div>

    {/* 3D MOTION */}
    <div className="play-card play-motion">
      <div className="play-card-label">
        <span>03 / 3D MOTION</span>
        <span>DEPTH STUDY</span>
      </div>

     <div className="motion-stage"
  onPointerMove={handlePlayMove}
  onPointerLeave={resetPlayMove}>
        <div className="motion-orbit orbit-one"></div>
        <div className="motion-orbit orbit-two"></div>
        <div className="motion-object">
          <div className="motion-face face-front"></div>
          <div className="motion-face face-back"></div>
          <div className="motion-face face-left"></div>
          <div className="motion-face face-right"></div>
          <div className="motion-face face-top"></div>
          <div className="motion-face face-bottom"></div>
        </div>
        <span className="motion-caption">OBJECT / 003</span>
      </div>

      <div className="play-card-footer">
        <b>3D MOTION EXPERIENCE</b>
        <span>SPATIAL EXPERIMENT</span>
      </div>
    </div>

  </div>

  <div className="playground-bottom">
    <span>EXPERIMENT WITHOUT LIMITS.</span>
    <span>✳</span>
  </div>
</section>
        {/* TOOLKIT */}
        <section className="toolkit-new section-pad" id="toolkit">
          <div className="section-label">
            <span>04 / MY TOOLKIT</span>
            <span>WHAT I BRING TO THE TABLE</span>
          </div>

          <div className="toolkit-layout">
            <div data-reveal>
              <p className="eyebrow">SKILLS & EXPERTISE</p>
              <h2>
                TOOLS OF<br />
                <em>THE TRADE.</em>
              </h2>
            </div>

            <div className="skill-list">
              {skills.map((skill, index) => (
                <div className="skill-item" key={skill}>
                  <span>0{index + 1}</span>
                  <b>{skill}</b>
                  <MoveUpRight size={18} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-new section-pad" id="contact">
          <div className="section-label">
            <span>05 / CONTACT</span>
            <span>OPEN FOR CREATIVE PROJECTS</span>
          </div>

          <div className="contact-main">
            <p className="eyebrow">HAVE A GOOD IDEA?</p>
            <h2>
              LET'S MAKE<br />
              <em>IT HAPPEN.</em>
            </h2>

            <a
              className="contact-button"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=vahidillikkal@gmail.com&su=Portfolio%20Enquiry"
              target="_blank"
              rel="noreferrer"
            >
              START A CONVERSATION <ArrowUpRight size={20} />
            </a>
          </div>

          <div className="contact-bottom">
            <div>
              <span className="eyebrow">FOLLOW MY JOURNEY</span>
              <div className="social-links">
                <a href="https://www.instagram.com/v.a.h.i.d.i.k/" target="_blank" rel="noreferrer">
                  INSTAGRAM <ArrowUpRight size={15} />
                </a>
                <a href="https://www.pinterest.com/its.vahid/" target="_blank" rel="noreferrer">
                  PINTEREST <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <div className="contact-location">
              <span className="eyebrow">BASED IN</span>
              <b>KERALA, INDIA</b>
              <span>AVAILABLE WORLDWIDE ↗</span>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer-new">
        <a href="#home" className="footer-logo" onClick={(e) => {
          e.preventDefault();
          go('home');
        }}>
          VAHID<span>®</span>
        </a>
        <span>INDEPENDENT CREATIVE / VISUAL THINKER</span>
        <span>© 2026 MUHAMMED ABDUL VAHID</span>
        <button onClick={() => go('home')}>
          BACK TO TOP <ArrowUpRight size={15} />
        </button>
      </footer>
    </>
  );
}

export default App;
