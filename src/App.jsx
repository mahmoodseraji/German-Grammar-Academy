import { useMemo, useState } from 'react';
import {
  ArrowRight, BookOpen, Check, ChevronDown, ChevronRight, CircleHelp,
  Clock3, GraduationCap, House, LockKeyhole, Menu, PanelLeftClose,
  Play, Settings2, Sparkles, Target, X
} from 'lucide-react';
import { a1Units, levels, totalA1Lessons } from './data/curriculum.js';

function App() {
  const [activeLevel, setActiveLevel] = useState('A1');
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedUnit, setSelectedUnit] = useState(a1Units[0].id);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const unit = useMemo(
    () => a1Units.find((item) => item.id === selectedUnit) ?? a1Units[0],
    [selectedUnit]
  );

  const openUnit = (id) => {
    setSelectedUnit(id);
    setActiveView('unit');
    setSelectedLesson(null);
    setSidebarOpen(false);
  };

  const openLesson = (lesson, index) => {
    setSelectedLesson({ title: lesson, index, unitTitle: unit.title });
    setActiveView('lesson');
    setSidebarOpen(false);
  };

  const goDashboard = () => {
    setActiveView('dashboard');
    setSelectedLesson(null);
    setSidebarOpen(false);
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><GraduationCap size={23} strokeWidth={2.2} /></div>
          <div className="brand-copy"><strong>Grammar Academy</strong><span>DEUTSCH LERNEN</span></div>
          <button className="icon-button sidebar-close" onClick={() => setSidebarOpen(false)} aria-label="Close menu"><X size={19} /></button>
        </div>

        <div className="side-label">YOUR CLASSROOM</div>
        <button className={`nav-link ${activeView === 'dashboard' ? 'active' : ''}`} onClick={goDashboard}>
          <House size={18} /><span>Dashboard</span>
        </button>
        <div className="side-label level-label">LEARNING LEVELS</div>
        <div className="level-nav">
          {levels.map((level) => (
            <button
              key={level.id}
              className={`level-link ${activeLevel === level.id ? 'selected' : ''} ${level.status !== 'active' ? 'muted' : ''}`}
              onClick={() => {
                if (level.status === 'active') { setActiveLevel(level.id); goDashboard(); }
              }}
              aria-disabled={level.status !== 'active'}
            >
              <span className={`level-pill level-${level.id.toLowerCase()}`}>{level.id}</span>
              <span className="level-name">{level.name}</span>
              {level.status === 'active' ? <span className="level-current">NOW</span> : <LockKeyhole size={14} className="locked-icon" />}
            </button>
          ))}
        </div>

        <div className="side-label unit-label">A1 COURSE CONTENT</div>
        <div className="side-units">
          {a1Units.map((item) => (
            <button key={item.id} className={`side-unit ${selectedUnit === item.id && activeView !== 'dashboard' ? 'unit-active' : ''}`} onClick={() => openUnit(item.id)}>
              <span className="side-unit-number">{item.number}</span><span>{item.title}</span>
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-note"><Sparkles size={16} /><span>Small steps.<br /><strong>Real progress.</strong></span></div>
          <button className="nav-link settings-link" onClick={() => setActiveView('settings')}><Settings2 size={18} /><span>Settings</span></button>
        </div>
      </aside>

      {sidebarOpen && <button className="mobile-scrim" onClick={() => setSidebarOpen(false)} aria-label="Close navigation" />}

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumbs">
            <button className="icon-button mobile-menu" onClick={() => setSidebarOpen(true)} aria-label="Open menu"><Menu size={21} /></button>
            <span>Academy</span><ChevronRight size={14} />
            <strong>{activeView === 'dashboard' ? 'Dashboard' : activeView === 'unit' ? unit.title : activeView === 'lesson' ? 'Lesson' : 'Settings'}</strong>
          </div>
          <div className="topbar-right">
            <span className="learning-status"><span className="status-dot" /> A1 LEARNING PATH</span>
            <div className="avatar">D</div>
          </div>
        </header>

        {activeView === 'dashboard' && (
          <Dashboard onOpenUnit={openUnit} onOpenLesson={openLesson} onSelectLevel={(id) => setActiveLevel(id)} activeLevel={activeLevel} />
        )}
        {activeView === 'unit' && (
          <UnitPage unit={unit} onBack={goDashboard} onOpenLesson={openLesson} />
        )}
        {activeView === 'lesson' && (
          <LessonPreview lesson={selectedLesson} onBack={() => openUnit(selectedUnit)} />
        )}
        {activeView === 'settings' && <SettingsPage onBack={goDashboard} />}
      </main>
    </div>
  );
}

function Dashboard({ onOpenUnit, onOpenLesson, onSelectLevel, activeLevel }) {
  return (
    <div className="page-content dashboard-page">
      <div className="welcome-row">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" /> YOUR GERMAN JOURNEY STARTS HERE</div>
          <h1>Learn German.<br /><span>Understand the rules.</span></h1>
          <p className="welcome-description">A clear path through German grammar, one concept at a time.</p>
        </div>
        <div className="welcome-illustration" aria-hidden="true">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="book-illustration"><BookOpen size={58} strokeWidth={1.35} /></div>
          <span className="float-word word-der">der</span><span className="float-word word-die">die</span><span className="float-word word-das">das</span>
          <span className="sparkle sparkle-a">✳</span><span className="sparkle sparkle-b">✦</span>
        </div>
      </div>

      <section className="level-section">
        <div className="section-heading"><div><span className="eyebrow">CHOOSE YOUR LEVEL</span><h2>Your learning path</h2></div><span className="section-caption">A1 is ready to explore</span></div>
        <div className="level-cards">
          {levels.map((level, index) => (
            <button key={level.id} className={`level-card card-${level.id.toLowerCase()} ${activeLevel === level.id ? 'card-selected' : ''} ${level.status !== 'active' ? 'card-disabled' : ''}`} onClick={() => onSelectLevel(level.id)} disabled={level.status !== 'active'}>
              <div className="level-card-top"><span className="large-level">{level.id}</span>{level.status === 'active' ? <span className="available-tag"><span /> AVAILABLE</span> : <span className="coming-tag"><LockKeyhole size={12} /> COMING SOON</span>}</div>
              <div className="level-card-title">{level.name}</div>
              <p>{level.description}</p>
              <div className="level-card-bottom">{level.status === 'active' ? <><span>Start learning</span><ArrowRight size={17} /></> : <span className="muted-copy">Content in preparation</span>}</div>
            </button>
          ))}
        </div>
      </section>

      <section className="continue-section">
        <div className="section-heading"><div><span className="eyebrow">YOUR A1 COURSE</span><h2>Explore the foundations</h2></div><span className="section-caption">{totalA1Lessons} grammar topics · 6 units</span></div>
        <div className="course-layout">
          <div className="unit-grid">
            {a1Units.map((unit) => (
              <button key={unit.id} className="unit-card" onClick={() => onOpenUnit(unit.id)}>
                <div className="unit-card-head"><span className="unit-index">{unit.number}</span><span className="unit-count">{unit.lessonCount} LESSONS</span></div>
                <h3>{unit.title}</h3><p>{unit.subtitle}</p>
                <div className="unit-card-footer"><span>Explore unit</span><ChevronRight size={17} /></div>
              </button>
            ))}
          </div>
          <aside className="study-card">
            <div className="study-icon"><Target size={20} /></div>
            <span className="eyebrow">A GOOD WAY TO START</span>
            <h3>Build a strong foundation.</h3>
            <p>Start with personal pronouns and the verb <em>sein</em>. These are the building blocks of your first German sentences.</p>
            <button className="primary-button" onClick={() => onOpenLesson(a1Units[0].lessons[0], 0)}>Start first lesson <ArrowRight size={16} /></button>
            <div className="study-divider" />
            <div className="study-tip"><Clock3 size={15} /><span>Take your time. Learn at your own pace.</span></div>
          </aside>
        </div>
      </section>
      <footer className="page-footer">GERMAN GRAMMAR ACADEMY <span>·</span> MADE FOR STEADY PROGRESS</footer>
    </div>
  );
}

function UnitPage({ unit, onBack, onOpenLesson }) {
  return (
    <div className="page-content inner-page">
      <button className="back-link" onClick={onBack}>← Back to dashboard</button>
      <div className="unit-hero">
        <span className="eyebrow">A1 · UNIT {unit.number}</span>
        <h1>{unit.title}</h1><p>{unit.subtitle}</p>
        <div className="unit-meta"><span><BookOpen size={15} /> {unit.lessonCount} lessons</span><span><Target size={15} /> Beginner level</span></div>
      </div>
      <div className="lesson-list-heading"><div><span className="eyebrow">UNIT CONTENT</span><h2>Lessons in this unit</h2></div><span className="section-caption">{unit.topicRange}</span></div>
      <div className="lesson-list">
        {unit.lessons.map((lesson, index) => (
          <button key={lesson} className="lesson-row" onClick={() => onOpenLesson(lesson, index)}>
            <span className="lesson-number">{String(index + 1).padStart(2, '0')}</span>
            <span className="lesson-row-copy"><strong>{lesson}</strong><small>Grammar explanation · Examples · Practice</small></span>
            <span className="lesson-start">Open lesson <ChevronRight size={16} /></span>
          </button>
        ))}
      </div>
    </div>
  );
}

function LessonPreview({ lesson, onBack }) {
  if (!lesson) return <div className="page-content inner-page"><button className="back-link" onClick={onBack}>← Back to unit</button><h1>Choose a lesson</h1></div>;
  return (
    <div className="page-content inner-page">
      <button className="back-link" onClick={onBack}>← Back to {lesson.unitTitle}</button>
      <div className="lesson-preview">
        <span className="eyebrow">A1 · LESSON {String(lesson.index + 1).padStart(2, '0')}</span>
        <h1>{lesson.title}</h1>
        <p className="lesson-intro">This lesson is part of the A1 learning path. The lesson content and interactive exercises will be added in the next implementation milestone.</p>
        <div className="lesson-flow">
          <div><span className="flow-number">01</span><div><strong>Discover</strong><p>Meet the grammar point in a short, natural context.</p></div><BookOpen size={20} /></div>
          <div><span className="flow-number">02</span><div><strong>Understand</strong><p>Explore clear explanations, patterns and examples.</p></div><CircleHelp size={20} /></div>
          <div><span className="flow-number">03</span><div><strong>Practice</strong><p>Apply what you have learned with focused exercises.</p></div><Target size={20} /></div>
          <div><span className="flow-number">04</span><div><strong>Review</strong><p>Get feedback and check your understanding.</p></div><Check size={20} /></div>
        </div>
        <div className="preview-notice"><Sparkles size={18} /><span><strong>Lesson framework preview</strong><br />The structure is ready. Full teaching content and answer checking are planned for Phase 2.</span></div>
      </div>
    </div>
  );
}

function SettingsPage({ onBack }) {
  return <div className="page-content inner-page"><button className="back-link" onClick={onBack}>← Back to dashboard</button><div className="unit-hero"><span className="eyebrow">PREFERENCES</span><h1>Settings</h1><p>Application preferences will be introduced as the learning features are implemented.</p></div><div className="preview-notice"><Settings2 size={18} /><span><strong>Settings foundation</strong><br />Progress controls and learning preferences will arrive with the progress system.</span></div></div>;
}

export default App;