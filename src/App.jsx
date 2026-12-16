import React,{useEffect,useRef,useState}from'react';import{ArrowDown,ArrowUpRight,Plus,Volume2,VolumeX,Menu as MenuIcon,X,MoveUpRight}from'lucide-react';import{gsap}from'gsap';import{ScrollTrigger}from'gsap/ScrollTrigger';gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    n: '01',
    title: 'LANDSCAPE STUDY',
   type: 'VISUAL JOURNAL',
    year: '2026',
    desc: 'A visual exploration through landscape and atmosphere.',
    img: '/images/landscape-photo.png',
    className: 'wide'
  },
  {
    n: '02',
    title: 'EVENT / DESIGN',
   type: 'EVENT / DESIGN',
    year: '2026',
    desc: 'A creative poster design for a special programme.',
    img: '/images/workshop-poster.png',
    className: 'tall'
  },
  {
    n: '03',
    title: 'TYPE EXPERIMENT',
    type: 'TYPE EXPERIMENT',
    year: '2026',
    desc: 'A creative exploration of lettering, colour and form.',
    img: '/images/typography-yellow.png',
    className: 'wide'
  },
  {
    n: '04',
    title: 'LETTERING STUDY',
    type: 'LETTERING STUDY',
    year: '2026',
    desc: 'Expressive lettering and experimental visual composition.',
    img: '/images/typography-green.png',
    className: 'tall'
  }
];

const experiments=[['01','FORM IN MOTION','https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=900&q=85'],['02','CHROMATIC NOISE','https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=900&q=85'],['03','SOFT GEOMETRY','https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85']];
function App(){const[loaded,setLoaded]=useState(false),[progress,setProgress]=useState(0),[menu,setMenu]=useState(false),[sound,setSound]=useState(false),[cursor,setCursor]=useState({x:-100,y:-100}),[active,setActive]=useState(0);const cursorRef=useRef(null),heroRef=useRef(null);
useEffect(()=>{let n=0;const t=setInterval(()=>{n=Math.min(100,n+Math.ceil(Math.random()*8));setProgress(n);if(n>=100){clearInterval(t);setTimeout(()=>setLoaded(true),450)}},65);return()=>clearInterval(t)},[]);

useEffect(() => {
  if (!loaded) return;

  const ctx = gsap.context(() => {
    gsap.from('.hero-v2-copy > *', {
      y: 40,
      opacity: 0,
      stagger: 0.15,
      duration: 1,
      ease: 'power3.out',
      delay: 0.2
    });

    gsap.from('.hero-v2-visual', {
      x: 50,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      delay: 0.3
    });

    gsap.from('.hero-v2-top > *, .hero-v2-bottom > *', {
      y: 20,
      opacity: 0,
      stagger: 0.12,
      duration: 0.8,
      delay: 0.5
    });

    gsap.utils.toArray('[data-reveal]').forEach(el => {
      gsap.from(el, {
        y: 55,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%'
        }
      });
    });

    gsap.utils.toArray('.project-row').forEach(el => {
      gsap.from(el.querySelector('.project-image'), {
        scale: 0.88,
        opacity: 0,
        duration: 1.1,
        scrollTrigger: {
          trigger: el,
          start: 'top 80%'
        }
      });
    });

    gsap.to('.about-orbit', {
      rotation: 360,
      duration: 30,
      repeat: -1,
      ease: 'none'
    });
  });

  return () => ctx.revert();
}, [loaded]);

useEffect(()=>{const move=e=>{setCursor({x:e.clientX,y:e.clientY});if(heroRef.current){const r=heroRef.current.getBoundingClientRect();const dx=(e.clientX-r.left-r.width/2)/r.width,dy=(e.clientY-r.top-r.height/2)/r.height;heroRef.current.style.setProperty('--mx',dx);heroRef.current.style.setProperty('--my',dy)}};window.addEventListener('mousemove',move);return()=>window.removeEventListener('mousemove',move)},[]);
const go=id=>{setMenu(false);document.getElementById(id)?.scrollIntoView({behavior:'smooth'})};
return <><div className={'loader '+(loaded?'loader-out':'')}><div className="loader-top"><span>MA VA® / PORTFOLIO</span><span>INDEPENDENT CREATIVE</span></div><div className="loader-center"><div className="loader-mark">V<span>.</span></div><div className="loader-progress"><span>LOADING EXPERIENCE</span><b>{String(progress).padStart(3,'0')}%</b></div><div className="loader-track"><i style={{width:progress+'%'}}/></div></div><div className="loader-bottom"><span>VISUAL SYSTEMS / 2026</span><span>KERALA, INDIA</span></div></div>
<div className="cursor" ref={cursorRef} style={{transform:`translate3d(${cursor.x}px,${cursor.y}px,0)`}}><span>VIEW</span></div>
<header className="nav"><a className="brand" href="#home" onClick={e=>{e.preventDefault();go('home')}}>VA<span>®</span></a><div className="nav-center"><span>INDEPENDENT CREATIVE</span><span>KERALA, INDIA · 2026</span></div><div className="nav-actions"><button className="sound" onClick={()=>setSound(!sound)}>{sound?<Volume2 size={14}/>:<VolumeX size={14}/>}<span>{sound?'SOUND ON':'SOUND OFF'}</span></button><button className="menu-button" onClick={()=>setMenu(true)}>MENU <Plus size={16}/></button></div></header>
{menu&&<div className="menu-overlay"><div className="menu-top"><span>VA® / INDEX</span><button onClick={()=>setMenu(false)}>CLOSE <X size={18}/></button></div><nav>{[['01','HOME'],['02','ABOUT'],['03','WORK'],['04','EXPERIMENTS'],['05','CONTACT']].map(([n,l])=><button key={l} onClick={()=>go(l.toLowerCase())}><small>{n}</small>{l}<ArrowUpRight/></button>)}</nav><div className="menu-foot"><span>INDEPENDENT CREATIVE / VISUAL THINKER</span><span>© 2026 VA®</span></div></div>}
<main>
<section className="hero hero-v2" id="home" ref={heroRef}>
  <div className="hero-grid" />

  <div className="hero-v2-top">
    <span className="hero-kicker">
      INDEPENDENT CREATIVE<br />
      / VISUAL THINKER
    </span>
    <span className="hero-index">
      KERALA, INDIA<br />
      PORTFOLIO — 2026
    </span>
  </div>

  <div className="hero-v2-main">
    <div className="hero-v2-copy">
      <p className="hero-v2-label">MUHAMMED ABDUL VAHID <span>®</span></p>

      <h1>
        VISUAL<br />
        <em>STORIES</em><span className="hero-v2-star">✳</span>
      </h1>

      <p className="hero-v2-description">
        I CREATE IDENTITIES, IMAGES<br />
        AND DIGITAL EXPERIENCES<br />
        THAT MAKE YOU FEEL.
      </p>

      <button className="hero-v2-link" onClick={() => go('work')}>
        EXPLORE SELECTED WORK <ArrowUpRight size={18} />
      </button>
    </div>

    <div className="hero-v2-visual">
      <img src="/images/hero-portrait.png" alt="Muhammed Abdul Vahid" />
      <span className="hero-v2-image-label">FIG. 001 / THE CREATIVE</span>
      <span className="hero-v2-image-number">VA®</span>
    </div>
  </div>

  <div className="hero-v2-bottom">
    <span>DESIGNER. ARTIST. DIGITAL CREATOR.</span>
    <span>FORM / FEELING / FUNCTION</span>
    <button className="scroll-cue" onClick={() => go('about')}>
      SCROLL TO EXPLORE <span><ArrowDown size={16} /></span>
    </button>
  </div>
</section>
<section className="about section-pad" id="about"><div className="section-label"><span>01 / THE PERSON</span><span>ABOUT — A POINT OF VIEW</span></div><div className="about-head" data-reveal><p className="eyebrow">A CREATIVE PRACTICE</p><h2>NOT JUST DESIGN.<br/><em>A WAY OF SEEING.</em></h2></div><div className="about-grid"><div className="about-visual"><div className="about-image"><img src="/images/hero-portrait.png" alt="Abstract installation artwork"/></div><div className="about-orbit"><span>IDEAS INTO IMAGES · IDEAS INTO IMAGES ·</span></div><span className="image-index">[ IMAGE / 001 ]</span></div><div className="about-copy" data-reveal><span className="copy-index">HELLO, I'M VAHID —</span><p>I’m a visual artist and multidisciplinary designer exploring the space between <strong>form, feeling and function.</strong></p><p>From identity systems and expressive typography to digital experiences and moving images, I build visual worlds with intention, curiosity and a little bit of the unexpected.</p><p className="muted">GOOD DESIGN DOESN'T JUST LOOK DIFFERENT. IT MAKES YOU LOOK AGAIN.</p><a className="text-link" href="#contact" onClick={e=>{e.preventDefault();go('contact')}}>LET'S CREATE SOMETHING <ArrowUpRight size={16}/></a></div></div></section>
<section className="work section-pad" id="work"><div className="section-label"><span>02 / SELECTED WORK</span><span>AN ONGOING COLLECTION</span></div><div className="work-heading"><h2 data-reveal>SELECTED<br/><em>MATTERS.</em></h2><p>A selection of visual explorations, identities and digital experiences. Each one a different question, each one a new way to see.</p></div>
<div className="project-list">
  {projects.map((p, i) => (
    <article
      className={`project-row ${p.className}`}
      key={p.n}
      onMouseEnter={() => setActive(i)}
      data-reveal
    >
      <div className="project-meta">
        <span>{p.n} / 05</span>
        <span>{p.type}</span>
      </div>

      <div className="project-image">
        <img
          src={p.img}
          alt={p.title}
          loading="lazy"
          decoding="async"
        />
        <div className="project-hover">
          <span>VIEW PROJECT</span>
          <ArrowUpRight size={22} />
        </div>
        <span className="project-number">{p.n}</span>
      </div>

      <div className="project-info">
        <h3>{p.title}</h3>
        <p>{p.desc}</p>
        <span>{p.year} — {p.type}</span>
      </div>
    </article>
  ))}
</div>
<div className="work-end">
  <span>MORE WORK IN PROGRESS</span>
  <span>05 — 05</span>
</div>
</section>
<section className="experiments section-pad" id="experiments"><div className="section-label"><span>03 / THE PLAYGROUND</span><span>STUDIES · TESTS · CURIOSITIES</span></div><div className="experiment-title"><h2 data-reveal>BEYOND<br/><em>THE FRAME.</em></h2><p>Not everything needs a brief. A space for visual instincts, happy accidents and ideas that refuse to sit still.</p></div><div className="experiment-grid">{experiments.map(([n,t,img],i)=><div className={'experiment-item exp-'+i} key={n}><div className="experiment-img"><img src={img} alt={t+' visual experiment'}/><span>0{n}</span></div><div className="experiment-caption"><b>{t}</b><span>VISUAL EXPERIMENT / 2026</span></div></div>)}</div><div className="experiment-note">A LITTLE LESS LOGIC.<br/>A LITTLE MORE MAGIC. <span>✳</span></div></section>
<section className="toolkit section-pad"><div className="section-label"><span>04 / WHAT I BRING</span><span>THE CREATIVE TOOLKIT</span></div><div className="toolkit-layout"><h2 data-reveal>TOOLS OF<br/><em>THE TRADE.</em></h2><div className="skill-list">{['GRAPHIC DESIGN','ART DIRECTION','TYPOGRAPHY','UI / UX DESIGN','VIDEO EDITING','VISUAL STORYTELLING','BRANDING','ILLUSTRATION'].map((s,i)=><div className="skill" key={s}><span>0{i+1}</span><b>{s}</b><MoveUpRight size={17}/></div>)}</div></div></section>
<section className="contact section-pad" id="contact"><div className="section-label"><span>05 / YOUR TURN</span><span>OPEN FOR SELECT PROJECTS</span></div><div className="contact-content"><p className="eyebrow">HAVE A GOOD ONE IN MIND?</p><h2>HAVE AN IDEA?<br/><em>LET'S MAKE<br/>IT REAL.</em></h2><a
  className="contact-cta"
  href="https://mail.google.com/mail/?view=cm&fs=1&to=vahidillikkal@gmail.com&su=Portfolio%20Enquiry"
  target="_blank"
  rel="noreferrer"
>
  START A CONVERSATION <ArrowUpRight/>
</a></div><div className="contact-bottom"><div><span className="eyebrow">FIND ME ELSEWHERE</span><div className="socials"><a href="https://www.instagram.com/v.a.h.i.d.i.k/" target="_blank" rel="noreferrer">INSTAGRAM <ArrowUpRight/></a><a href="https://www.pinterest.com/its.vahid/" target="_blank" rel="noreferrer">PINTEREST <ArrowUpRight/></a></div></div><div className="location"><span className="eyebrow">BASED IN</span><b>KERALA, INDIA</b><span>AVAILABLE WORLDWIDE ↗</span></div></div></section>
</main><footer><a className="footer-mark" href="#home" onClick={e=>{e.preventDefault();go('home')}}>VA<span>®</span></a><span>INDEPENDENT CREATIVE / VISUAL THINKER</span><span>© 2026 MUHAMMED ABDUL VAHID</span><button onClick={()=>go('home')}>BACK TO TOP <ArrowUpRight size={14}/></button></footer>
</>};export default App;
