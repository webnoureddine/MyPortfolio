import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import { TypeAnimation } from 'react-type-animation';
import profilePic from '../me.jpg';

const C = {
  bg:         '#0C0C0A',
  bgCard:     '#141412',
  border:     'rgba(255,255,255,0.07)',
  borderAcc:  'rgba(200,184,74,0.25)',
  text:       '#F0EDE6',
  textMuted:  '#7A7872',
  textSub:    '#A8A49C',
  accent:     '#C8B84A',
  accentDim:  'rgba(200,184,74,0.14)',
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
};

// Default tech stack — can be extended later from Firestore
const techStack = [
  { label: 'React.js' },
  { label: 'Django' },
  { label: 'Python' },
  { label: 'PostgreSQL' },
  { label: 'Automation' },
  { label: 'Neo4j' },
];

/**
 * Home — receives `settings` from Firestore (via App.js) and `language` toggle.
 * Falls back gracefully if settings haven't loaded yet.
 */
export default function Home({ language, settings }) {
  const controls = useAnimation();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    if (inView) controls.start('visible');
  }, [controls, inView]);

  // ── Firebase-driven values with safe fallbacks ──
  const displayName  = settings?.displayName  ?? 'IbraDev';
  const location     = settings?.location     ?? 'Algiers, Algeria';
  const available    = settings?.available    ?? true;
  const yearsExp     = settings?.yearsExp     ?? '4+';
  const projectCount = settings?.projectCount ?? '10+';

  const bioEn = settings?.homeDescEn ?? 'Crafting modern web experiences with React & Django, building intelligent automations with Python and automation programmes — from Algiers to anywhere.';
  const bioFr = settings?.homeDescFr ?? "Création d'expériences web avec React & Django, automatisations intelligentes avec Python et automation programmes — depuis Alger.";

  return (
    <section
      id="home"
      ref={ref}
      style={{ minHeight: '100vh', background: C.bg, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center' }}
    >
      {/* Grid background */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
      }} />

      {/* Glow blobs */}
      <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(200,184,74,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '10%', left: '-5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(200,184,74,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '7rem 2rem 5rem', width: '100%' }}>
        <motion.div
          initial="hidden"
          animate={controls}
          variants={stagger}
          style={{ display: 'grid', gap: '5rem', alignItems: 'center' }}
          className="lg:grid-cols-2"
        >

          {/* LEFT */}
          <div>
            {/* Status badge */}
            <motion.div variants={fadeUp} style={{ marginBottom: '2.5rem' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.4rem 1rem', background: C.accentDim,
                border: `1px solid ${C.borderAcc}`, borderRadius: '4px',
                color: C.accent, fontSize: '0.75rem', fontWeight: 600,
                letterSpacing: '0.1em', textTransform: 'uppercase',
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: available ? C.accent : C.textMuted, display: 'inline-block', animation: 'pulse 2s infinite' }} />
                {available
                  ? (language === 'en' ? 'Available for work' : 'Disponible pour travailler')
                  : (language === 'en' ? 'Currently busy' : 'Actuellement occupé')}
              </span>
            </motion.div>

            {/* Name — dynamic from Firebase */}
            <motion.div variants={fadeUp}>
              <p style={{ color: C.textMuted, fontSize: '0.95rem', fontWeight: 400, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
                {language === 'en' ? 'Full-Stack Developer' : 'Développeur Full-Stack'}
              </p>
              {/* Split name on first space for the two-line gradient effect */}
              <h1 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 'clamp(3.5rem, 8vw, 5.5rem)', fontWeight: 400, lineHeight: 1.0, color: C.text, margin: '0 0 0.2rem', letterSpacing: '-0.02em' }}>
                {displayName.split(' ')[0]}
              </h1>
              <h1 style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(3.5rem, 8vw, 5.5rem)', fontWeight: 400, lineHeight: 1.0,
                background: `linear-gradient(135deg, ${C.accent} 0%, #E8D06A 100%)`,
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                margin: '0 0 2.5rem', letterSpacing: '-0.02em', fontStyle: 'italic',
              }}>
                {displayName.split(' ').slice(1).join(' ') || 'Dev'}
              </h1>
            </motion.div>

            {/* Typing role */}
            <motion.div variants={fadeUp} style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: 2, height: '1.4em', background: C.accent, borderRadius: 2, flexShrink: 0 }} />
                <h2 style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: C.textSub, fontWeight: 400, margin: 0, letterSpacing: '0.02em' }}>
                  <TypeAnimation
                    sequence={language === 'en'
                      ? ['Full-Stack Developer', 2200, 'React.js Specialist', 2200, 'Automation Engineer', 2200, 'Django Backend Expert', 2200]
                      : ['Développeur Full-Stack', 2200, 'Spécialiste React.js', 2200, 'Ingénieur Automatisation', 2200, 'Expert Backend Django', 2200]}
                    wrapper="span" speed={55} repeat={Infinity} cursor={false}
                  />
                </h2>
              </div>
            </motion.div>

            {/* Bio — dynamic */}
            <motion.p variants={fadeUp} style={{ color: C.textMuted, fontSize: '1rem', lineHeight: 1.9, maxWidth: '30rem', marginBottom: '3rem' }}>
              {language === 'en' ? bioEn : bioFr}
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '3.5rem' }}>
              <a href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                style={{ padding: '0.9rem 2rem', background: C.accent, color: '#0C0C0A', fontWeight: 700, fontSize: '0.88rem', borderRadius: '6px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.6rem', letterSpacing: '0.04em', transition: 'all 0.25s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.9'} onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
                {language === 'en' ? "Let's talk" : 'Discutons'}
                <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
              </a>
              <a href="#projects" onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                style={{ padding: '0.9rem 2rem', background: 'transparent', color: C.textSub, fontWeight: 500, fontSize: '0.88rem', borderRadius: '6px', textDecoration: 'none', border: `1px solid ${C.border}`, display: 'inline-flex', alignItems: 'center', gap: '0.6rem', letterSpacing: '0.04em', transition: 'all 0.25s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = C.borderAcc; e.currentTarget.style.color = C.text; }} onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.textSub; }}>
                {language === 'en' ? 'View work' : 'Voir projets'}
              </a>
              <a href="/cv.pdf" download
                style={{ padding: '0.9rem 2rem', background: 'transparent', color: C.accent, fontWeight: 600, fontSize: '0.88rem', borderRadius: '6px', textDecoration: 'none', border: `1px solid rgba(200,184,74,0.28)`, display: 'inline-flex', alignItems: 'center', gap: '0.55rem', letterSpacing: '0.04em', transition: 'all 0.25s' }}
                onMouseEnter={e => { e.currentTarget.style.background = C.accent; e.currentTarget.style.color = '#0C0C0A'; }} onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = C.accent; }}>
                <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                {language === 'en' ? 'Download CV' : 'Télécharger CV'}
              </a>
            </motion.div>

            {/* Tech stack */}
            <motion.div variants={fadeUp}>
              <p style={{ color: C.textMuted, fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1rem' }}>
                {language === 'en' ? 'Tech stack' : 'Technologies'}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {(settings?.techStack ?? techStack).map((t, i) => (
                  <motion.div key={i} whileHover={{ y: -3, borderColor: C.borderAcc }}
                    style={{ padding: '0.4rem 0.9rem', background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: '5px', color: C.textSub, fontSize: '0.78rem', fontWeight: 500, transition: 'all 0.2s', cursor: 'default' }}>
                    {typeof t === 'string' ? t : t.label}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT — photo */}
          <motion.div variants={fadeUp} style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', top: -12, left: -12, width: 32, height: 32, borderTop: `2px solid ${C.accent}`, borderLeft: `2px solid ${C.accent}`, borderRadius: '2px 0 0 0' }} />
              <div style={{ position: 'absolute', bottom: -12, right: -12, width: 32, height: 32, borderBottom: `2px solid ${C.accent}`, borderRight: `2px solid ${C.accent}`, borderRadius: '0 0 2px 0' }} />
              <div style={{ position: 'absolute', top: -12, right: -12, width: 32, height: 32, borderTop: `2px solid ${C.border}`, borderRight: `2px solid ${C.border}`, borderRadius: '0 2px 0 0' }} />
              <div style={{ position: 'absolute', bottom: -12, left: -12, width: 32, height: 32, borderBottom: `2px solid ${C.border}`, borderLeft: `2px solid ${C.border}`, borderRadius: '0 0 0 2px' }} />

              <motion.div animate={{ y: [-8, 0, -8] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
                <div style={{ width: 320, height: 400, borderRadius: '8px', overflow: 'hidden', border: `1px solid ${C.border}`, position: 'relative' }}>
                  <img src={settings?.photoUrl ?? profilePic} alt={displayName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 60%, rgba(12,12,10,0.7) 100%)' }} />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem 1.25rem' }}>
                    <p style={{ color: C.text, fontWeight: 600, fontSize: '1rem', margin: 0 }}>{displayName}</p>
                    <p style={{ color: C.accent, fontSize: '0.78rem', margin: '0.2rem 0 0', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{location}</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating stat cards */}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }}
                style={{ position: 'absolute', right: -70, top: '15%', background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: '8px', padding: '1rem 1.25rem', minWidth: 110 }} className="hidden lg:block">
                <p style={{ fontSize: '1.8rem', fontWeight: 700, color: C.text, margin: 0, lineHeight: 1, fontFamily: "'DM Serif Display', serif" }}>{yearsExp}</p>
                <p style={{ color: C.textMuted, fontSize: '0.7rem', margin: '0.3rem 0 0', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{language === 'en' ? 'Years exp.' : 'Ans exp.'}</p>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.0 }}
                style={{ position: 'absolute', right: -70, top: '50%', background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: '8px', padding: '1rem 1.25rem', minWidth: 110 }} className="hidden lg:block">
                <p style={{ fontSize: '1.8rem', fontWeight: 700, color: C.text, margin: 0, lineHeight: 1, fontFamily: "'DM Serif Display', serif" }}>{projectCount}</p>
                <p style={{ color: C.textMuted, fontSize: '0.7rem', margin: '0.3rem 0 0', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{language === 'en' ? 'Projects' : 'Projets'}</p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}
        animate={{ y: [0, 8, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}>
        <div style={{ width: 1, height: 40, background: `linear-gradient(to bottom, transparent, ${C.textMuted})`, borderRadius: 1 }} />
      </motion.div>

      <style>{`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }`}</style>
    </section>
  );
}
