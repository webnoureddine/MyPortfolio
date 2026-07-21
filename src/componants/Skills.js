import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';

const C = {
  bg:        '#0C0C0A', bgCard: '#141412', bgCard2: '#1A1A17',
  border:    'rgba(255,255,255,0.07)', borderAcc: 'rgba(200,184,74,0.22)',
  text:      '#F0EDE6', textMuted: '#7A7872', textSub: '#A8A49C',
  accent:    '#C8B84A', accentDim: 'rgba(200,184,74,0.1)',
  track:     'rgba(255,255,255,0.07)',
};

const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const fadeUp  = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };

// Fallback data if Firestore skills collection is empty
const defaultCategories = [
  { num: '01', titleEn: 'Frontend',        titleFr: 'Frontend',          skills: [{ name: 'React.js', level: 95 }, { name: 'Tailwind CSS', level: 92 }, { name: 'JavaScript ES6+', level: 94 }] },
  { num: '02', titleEn: 'Backend & APIs',  titleFr: 'Backend & APIs',    skills: [{ name: 'Django', level: 93 }, { name: 'Python', level: 95 }, { name: 'REST APIs', level: 92 }] },
  { num: '03', titleEn: 'Databases',       titleFr: 'Bases de Données',  skills: [{ name: 'PostgreSQL', level: 88 }, { name: 'Neo4j', level: 85 }] },
  { num: '04', titleEn: 'Automation & AI', titleFr: 'Automatisation & IA', skills: [{ name: 'Python Automation', level: 96 }, { name: 'automations', level: 94 }] },
];

const defaultTools = ['Git & GitHub', 'VS Code', 'Postman', 'Docker', 'Vercel', 'Linux', 'Figma'];

const SkillBar = ({ skill, index }) => (
  <div style={{ marginBottom: '1.1rem' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
      <span style={{ color: C.textSub, fontSize: '0.83rem', fontWeight: 400 }}>{skill.name}</span>
      <span style={{ color: C.textMuted, fontSize: '0.72rem', letterSpacing: '0.04em' }}>{skill.level}%</span>
    </div>
    <div style={{ height: 3, background: C.track, borderRadius: 2, overflow: 'hidden' }}>
      <motion.div
        style={{ height: '100%', borderRadius: 2, background: C.accent }}
        initial={{ width: 0 }}
        whileInView={{ width: `${skill.level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.3, delay: index * 0.08 + 0.2, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  </div>
);

/**
 * Skills — receives `skills` array from Firestore (via App.js).
 * Each Firestore `skills` document should have:
 *   num, titleEn, titleFr, skills (array of {name, level})
 * Optionally one document can have isTools: true and skills: [{name: 'Git'}] (no level).
 */
function Skills({ language, skills: firestoreSkills }) {
  const controls = useAnimation();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    if (inView) controls.start('visible');
  }, [controls, inView]);

  // Separate tools from skill categories in Firestore
  const toolsDoc    = (firestoreSkills ?? []).find((s) => s.isTools);
  const categories  = (firestoreSkills ?? []).filter((s) => !s.isTools);
  const displayCats = categories.length > 0 ? categories : defaultCategories;
  const tools       = toolsDoc ? toolsDoc.skills.map((s) => s.name) : defaultTools;

  return (
    <motion.section
      id="skills" ref={ref} initial="hidden" animate={controls} variants={stagger}
      style={{ padding: '7rem 2rem', background: C.bg, position: 'relative', overflow: 'hidden' }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: C.border }} />
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: `linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)`, backgroundSize: '80px 80px' }} />

      <div style={{ maxWidth: '72rem', margin: '0 auto', position: 'relative' }}>

        <motion.div variants={fadeUp} style={{ marginBottom: '5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
              <span style={{ color: C.accent, fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase' }}>Expertise</span>
              <div style={{ height: 1, width: 48, background: C.border }} />
            </div>
            <h2 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 400, color: C.text, margin: 0, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              {language === 'en' ? 'Skills & Technologies' : 'Compétences'}
            </h2>
          </div>
          <p style={{ color: C.textMuted, fontSize: '0.95rem', maxWidth: '22rem', lineHeight: 1.8, margin: 0 }}>
            {language === 'en' ? 'Modern web, scalable backends, and intelligent automation — full ownership of the stack.' : "Web moderne, backends évolutifs et automatisation intelligente — maîtrise totale de la stack."}
          </p>
        </motion.div>

        <div style={{ display: 'grid', gap: '1px', background: C.border, borderRadius: '8px', overflow: 'hidden', border: `1px solid ${C.border}`, marginBottom: '1px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3">
          {displayCats.map((cat, ci) => (
            <motion.div key={ci} variants={fadeUp} whileHover={{ background: '#161614' }}
              style={{ padding: '2rem', background: C.bgCard, transition: 'background 0.25s' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginBottom: '1.75rem' }}>
                <span style={{ color: C.accent, fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em' }}>{cat.num}</span>
                <h3 style={{ color: C.text, fontSize: '0.95rem', fontWeight: 600, margin: 0 }}>
                  {language === 'en' ? cat.titleEn : (cat.titleFr ?? cat.titleEn)}
                </h3>
              </div>
              {(cat.skills ?? []).map((skill, si) => (
                <SkillBar key={si} skill={skill} index={si + ci * 4} />
              ))}
            </motion.div>
          ))}

          {/* Tools card */}
          <motion.div variants={fadeUp} whileHover={{ background: '#161614' }}
            style={{ padding: '2rem', background: C.bgCard, transition: 'background 0.25s' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginBottom: '1.75rem' }}>
              <span style={{ color: C.accent, fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em' }}>
                {String(displayCats.length + 1).padStart(2, '0')}
              </span>
              <h3 style={{ color: C.text, fontSize: '0.95rem', fontWeight: 600, margin: 0 }}>
                {language === 'en' ? 'Tools' : 'Outils'}
              </h3>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {tools.map((tool) => (
                <span key={tool} style={{ padding: '0.35rem 0.85rem', background: C.bg, border: `1px solid ${C.border}`, borderRadius: '4px', color: C.textMuted, fontSize: '0.78rem', letterSpacing: '0.03em' }}>
                  {tool}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* CTA banner */}
        <motion.div variants={fadeUp} style={{ marginTop: '5rem' }}>
          <div style={{ border: `1px solid ${C.border}`, borderRadius: '8px', padding: '3rem 2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem', background: C.bgCard, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: C.accent }} />
            <div>
              <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', color: C.text, fontWeight: 400, margin: '0 0 0.5rem' }}>
                {language === 'en' ? "Ready to build something great?" : "Prêt à construire quelque chose ?"}
              </h3>
              <p style={{ color: C.textMuted, margin: 0, fontSize: '0.95rem' }}>
                {language === 'en' ? "Web app, automation, or backend — let's make it happen." : "Application web, automatisation ou backend — faisons-le."}
              </p>
            </div>
            <motion.a href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              style={{ padding: '0.9rem 2rem', background: C.accent, color: '#0C0C0A', fontWeight: 700, fontSize: '0.88rem', borderRadius: '6px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.6rem', letterSpacing: '0.04em', whiteSpace: 'nowrap' }}
              whileHover={{ opacity: 0.9 }} whileTap={{ scale: 0.97 }}>
              {language === 'en' ? 'Start a project' : 'Démarrer un projet'}
              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Skills;
