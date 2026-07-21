import { useState } from 'react';

/**
 * AdminPage.js — Firebase-free version.
 * Edits are local/in-memory only. To persist changes, update
 * the static data in usePortfolioData.js directly.
 */

const C = {
  bg: '#0C0C0A', bgCard: '#141412', bgCard2: '#1A1A17',
  border: 'rgba(255,255,255,0.09)', borderAcc: 'rgba(200,184,74,0.3)',
  text: '#F0EDE6', textMuted: '#7A7872', textSub: '#A8A49C',
  accent: '#C8B84A', accentDim: 'rgba(200,184,74,0.12)',
  danger: '#EF4444', dangerDim: 'rgba(239,68,68,0.12)',
  success: '#4ADE80',
};

const inp = {
  width: '100%', padding: '0.7rem 0.9rem', background: C.bg,
  border: `1px solid ${C.border}`, borderRadius: '6px', color: C.text,
  fontSize: '0.875rem', outline: 'none', boxSizing: 'border-box',
  fontFamily: "'DM Sans', sans-serif",
};

const btn = {
  padding: '0.65rem 1.4rem', borderRadius: '6px', cursor: 'pointer',
  fontWeight: 600, fontSize: '0.82rem', letterSpacing: '0.04em',
  border: 'none', fontFamily: "'DM Sans', sans-serif",
};

function Section({ title, children }) {
  return (
    <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: '8px', overflow: 'hidden', marginBottom: '2rem' }}>
      <div style={{ padding: '1.25rem 1.75rem', borderBottom: `1px solid ${C.border}` }}>
        <h2 style={{ color: C.text, fontSize: '0.95rem', fontWeight: 600, margin: 0 }}>{title}</h2>
      </div>
      <div style={{ padding: '1.75rem' }}>{children}</div>
    </div>
  );
}

function SettingsForm({ initial }) {
  const [form, setForm] = useState({ ...initial });
  const [saved, setSaved] = useState(false);

  const handleChange = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
    // To persist: update staticSettings in usePortfolioData.js
    console.log('Settings snapshot (copy to usePortfolioData.js):', JSON.stringify(form, null, 2));
  };

  const Field = ({ label, field, multiline = false, type = 'text' }) => (
    <div style={{ marginBottom: '1.1rem' }}>
      <label style={{ display: 'block', color: C.textMuted, fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>{label}</label>
      {multiline
        ? <textarea value={form[field] ?? ''} onChange={(e) => handleChange(field, e.target.value)} rows={3} style={{ ...inp, resize: 'vertical', lineHeight: 1.6 }} />
        : <input type={type} value={form[field] ?? ''} onChange={(e) => handleChange(field, type === 'checkbox' ? e.target.checked : e.target.value)} style={inp} />
      }
    </div>
  );

  return (
    <div>
      <div style={{ padding: '0.75rem 1rem', background: 'rgba(200,184,74,0.08)', border: `1px solid ${C.borderAcc}`, borderRadius: '6px', marginBottom: '1.5rem' }}>
        <p style={{ color: C.accent, fontSize: '0.8rem', margin: 0 }}>
          ℹ️ Changes are previewed locally. To save permanently, copy the console output to <code>usePortfolioData.js</code>.
        </p>
      </div>
      <div style={{ display: 'grid', gap: '0 1.5rem' }} className="grid md:grid-cols-2">
        <Field label="Display Name" field="displayName" />
        <Field label="Location" field="location" />
        <Field label="Email" field="email" type="email" />
        <Field label="LinkedIn URL" field="linkedin" />
        <Field label="GitHub URL" field="github" />
        <Field label="Years Experience" field="yearsExp" />
        <Field label="Project Count" field="projectCount" />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', padding: '0.75rem 1rem', background: C.bg, borderRadius: '6px', border: `1px solid ${C.border}` }}>
        <input type="checkbox" id="available" checked={form.available ?? true}
          onChange={(e) => handleChange('available', e.target.checked)} style={{ accentColor: C.accent, width: 16, height: 16 }} />
        <label htmlFor="available" style={{ color: C.textSub, fontSize: '0.88rem', cursor: 'pointer' }}>Available for work (shown on homepage badge)</label>
      </div>

      <p style={{ color: C.accent, fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 1rem' }}>Home Bio</p>
      <Field label="Home Bio (EN)" field="homeDescEn" multiline />
      <Field label="Home Bio (FR)" field="homeDescFr" multiline />

      <p style={{ color: C.accent, fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', margin: '1.5rem 0 1rem' }}>About Section</p>
      <Field label="About Paragraph 1 (EN)" field="aboutBioEn" multiline />
      <Field label="About Paragraph 1 (FR)" field="aboutBioFr" multiline />
      <Field label="About Paragraph 2 (EN)" field="aboutBio2En" multiline />
      <Field label="About Paragraph 2 (FR)" field="aboutBio2Fr" multiline />

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1.5rem' }}>
        <button onClick={handleSave} style={{ ...btn, background: C.accent, color: '#0C0C0A' }}>Save Settings</button>
        {saved && <span style={{ color: C.success, fontSize: '0.82rem', fontWeight: 600 }}>✓ Logged to console!</span>}
      </div>
    </div>
  );
}

function ProjectForm({ initial, onSave, onCancel }) {
  const blank = {
    title: '', titleFr: '', description: '', descriptionFr: '',
    longDescription: '', longDescriptionFr: '',
    technologies: '', category: 'web', github: '', videoUrl: '',
    index: '', order: 99,
  };
  const [form, setForm] = useState(initial
    ? { ...initial, technologies: Array.isArray(initial.technologies) ? initial.technologies.join(', ') : initial.technologies }
    : blank);

  const handleChange = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const handleSave = () => {
    const payload = {
      ...form,
      technologies: form.technologies.split(',').map((t) => t.trim()).filter(Boolean),
      order: Number(form.order) || 99,
    };
    onSave(payload);
  };

  const Field = ({ label, field, multiline = false }) => (
    <div style={{ marginBottom: '1rem' }}>
      <label style={{ display: 'block', color: C.textMuted, fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.35rem' }}>{label}</label>
      {multiline
        ? <textarea value={form[field] ?? ''} onChange={(e) => handleChange(field, e.target.value)} rows={3} style={{ ...inp, resize: 'vertical', lineHeight: 1.6 }} />
        : <input value={form[field] ?? ''} onChange={(e) => handleChange(field, e.target.value)} style={inp} />
      }
    </div>
  );

  return (
    <div style={{ background: C.bgCard2, border: `1px solid ${C.borderAcc}`, borderRadius: '8px', padding: '1.75rem', marginBottom: '1.5rem' }}>
      <h3 style={{ color: C.accent, fontSize: '0.85rem', fontWeight: 600, margin: '0 0 1.5rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
        {initial ? 'Edit Project' : 'Add New Project'}
      </h3>
      <div style={{ display: 'grid', gap: '0 1.5rem' }} className="grid md:grid-cols-2">
        <Field label="Title (EN)" field="title" />
        <Field label="Title (FR)" field="titleFr" />
        <Field label="Short Description (EN)" field="description" multiline />
        <Field label="Short Description (FR)" field="descriptionFr" multiline />
        <Field label="Long Description (EN)" field="longDescription" multiline />
        <Field label="Long Description (FR)" field="longDescriptionFr" multiline />
        <Field label="Technologies (comma-separated)" field="technologies" />
        <Field label="Category (web/backend/automation/desktop)" field="category" />
        <Field label="GitHub URL" field="github" />
        <Field label="Video URL" field="videoUrl" />
        <Field label="Index label (e.g. 01)" field="index" />
        <Field label="Sort Order (number)" field="order" />
      </div>
      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
        <button onClick={handleSave} style={{ ...btn, background: C.accent, color: '#0C0C0A' }}>Save Project</button>
        {onCancel && <button onClick={onCancel} style={{ ...btn, background: 'transparent', border: `1px solid ${C.border}`, color: C.textMuted }}>Cancel</button>}
      </div>
    </div>
  );
}

function ProjectsManager({ initialProjects }) {
  const [projects, setProjects] = useState(initialProjects ?? []);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const handleSave = (payload) => {
    if (editing) {
      setProjects((ps) => ps.map((p) => p.id === editing.id ? { ...p, ...payload } : p));
      setEditing(null);
    } else {
      const newProject = { ...payload, id: `p${Date.now()}` };
      setProjects((ps) => [...ps, newProject].sort((a, b) => a.order - b.order));
      setShowForm(false);
    }
    console.log('Projects snapshot (copy to usePortfolioData.js):', JSON.stringify(projects, null, 2));
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this project?')) return;
    setProjects((ps) => ps.filter((p) => p.id !== id));
  };

  return (
    <div>
      <div style={{ padding: '0.75rem 1rem', background: 'rgba(200,184,74,0.08)', border: `1px solid ${C.borderAcc}`, borderRadius: '6px', marginBottom: '1.5rem' }}>
        <p style={{ color: C.accent, fontSize: '0.8rem', margin: 0 }}>
          ℹ️ Changes live in memory. Copy the console output to <code>staticProjects</code> in <code>usePortfolioData.js</code> to persist.
        </p>
      </div>

      {(showForm && !editing) && <ProjectForm onSave={handleSave} onCancel={() => setShowForm(false)} />}
      {editing && <ProjectForm initial={editing} onSave={handleSave} onCancel={() => setEditing(null)} />}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {projects.map((p) => (
          <div key={p.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', padding: '1rem 1.25rem', background: C.bg, borderRadius: '6px', border: `1px solid ${C.border}`, flexWrap: 'wrap' }}>
            <div>
              <p style={{ color: C.text, fontWeight: 600, fontSize: '0.9rem', margin: 0 }}>{p.title}</p>
              <p style={{ color: C.textMuted, fontSize: '0.75rem', margin: '0.2rem 0 0' }}>{p.category} · order: {p.order}</p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button onClick={() => { setEditing(p); setShowForm(false); }} style={{ ...btn, background: C.accentDim, border: `1px solid ${C.borderAcc}`, color: C.accent, padding: '0.5rem 1rem' }}>Edit</button>
              <button onClick={() => handleDelete(p.id)} style={{ ...btn, background: C.dangerDim, border: `1px solid rgba(239,68,68,0.3)`, color: C.danger, padding: '0.5rem 1rem' }}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {!showForm && !editing && (
        <button onClick={() => setShowForm(true)} style={{ ...btn, background: C.accent, color: '#0C0C0A', marginTop: '1.25rem' }}>+ Add Project</button>
      )}
    </div>
  );
}

function AdminPage({ settings, projects }) {
  const [tab, setTab] = useState('settings');

  const tabs = [
    { id: 'settings', label: 'Settings' },
    { id: 'projects', label: 'Projects' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: C.bg, padding: '2rem' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: 34, height: 34, borderRadius: '7px', background: C.accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 14L8 2L14 14" stroke="#0C0C0A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M4.5 9.5H11.5" stroke="#0C0C0A" strokeWidth="2.2" strokeLinecap="round"/></svg>
            </div>
            <div>
              <p style={{ color: C.text, fontWeight: 700, margin: 0 }}>Portfolio CMS</p>
              <p style={{ color: C.textMuted, fontSize: '0.72rem', margin: 0 }}>Static mode — no Firebase</p>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', borderBottom: `1px solid ${C.border}`, paddingBottom: '1rem' }}>
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ ...btn, background: tab === t.id ? C.accentDim : 'transparent', border: `1px solid ${tab === t.id ? C.borderAcc : C.border}`, color: tab === t.id ? C.accent : C.textMuted }}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'settings' && (
          <Section title="Global Settings — Name, Bio, Contact">
            <SettingsForm initial={settings} />
          </Section>
        )}

        {tab === 'projects' && (
          <Section title="Projects — Add, Edit, Delete">
            <ProjectsManager initialProjects={projects} />
          </Section>
        )}
      </div>
    </div>
  );
}

export default AdminPage;
