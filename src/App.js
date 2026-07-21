import { useState } from 'react';
import Navbar    from './componants/Navbar';
import Home      from './componants/Home';
import About     from './componants/About';
import Skills    from './componants/Skills';
import Projects  from './componants/Projects';
import Contact   from './componants/Contact';

import { usePortfolioData } from './componants/usePortfolioData';

/**
 * App.js — root component.
 *
 * Route /admin → AdminPage (password-protected CMS)
 * Everything else → public portfolio (data from Firestore via usePortfolioData)
 */
function App() {
  const [language, setLanguage]   = useState('en');
  const toggleLanguage = () => setLanguage((l) => (l === 'en' ? 'fr' : 'en'));

  // Firestore real-time data
  const { settings, projects, skills, loading } = usePortfolioData();



  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: '#0C0C0A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 40, height: 40, borderRadius: '50%', border: '2px solid rgba(200,184,74,0.2)', borderTopColor: '#C8B84A', animation: 'spin 0.8s linear infinite', margin: '0 auto 1rem' }} />
          <p style={{ color: '#7A7872', fontSize: '0.85rem', letterSpacing: '0.08em' }}>Loading portfolio…</p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <Navbar language={language} toggleLanguage={toggleLanguage} />
      <Home     language={language} settings={settings} />
      <About    language={language} settings={settings} />
      <Skills   language={language} skills={skills} />
      <Projects language={language} projects={projects} />
      <Contact  language={language} settings={settings} />
    </div>
  );
}

export default App;
