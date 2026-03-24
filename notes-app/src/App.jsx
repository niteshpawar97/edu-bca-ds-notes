import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Content from './components/Content';
import TeachingPlan from './components/TeachingPlan';
import Downloads from './components/Downloads';
import { units } from './data/units';
import './App.css';

function App() {
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [showPlan, setShowPlan] = useState(false);
  const [showDownloads, setShowDownloads] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1024);
  const [lang, setLang] = useState('both');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  // Track resize
  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (!mobile && !sidebarOpen) setSidebarOpen(true);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [sidebarOpen]);

  const closeSidebarOnMobile = () => {
    if (isMobile) setSidebarOpen(false);
  };

  const handleTopicSelect = (unit, topic) => {
    setSelectedUnit(unit);
    setSelectedTopic(topic);
    setShowPlan(false);
    setShowDownloads(false);
    closeSidebarOnMobile();
  };

  const handlePlanClick = () => {
    setShowPlan(true);
    setShowDownloads(false);
    setSelectedUnit(null);
    setSelectedTopic(null);
    closeSidebarOnMobile();
  };

  const handleDownloadsClick = () => {
    setShowDownloads(true);
    setShowPlan(false);
    setSelectedUnit(null);
    setSelectedTopic(null);
    closeSidebarOnMobile();
  };

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  // Navigate to next/prev topic
  const allTopics = units.flatMap(u => u.topics.map(t => ({ unit: u, topic: t })));
  const currentIdx = selectedTopic
    ? allTopics.findIndex(t => t.topic.id === selectedTopic.id)
    : -1;

  const goNext = () => {
    if (currentIdx < allTopics.length - 1) {
      const next = allTopics[currentIdx + 1];
      handleTopicSelect(next.unit, next.topic);
    }
  };
  const goPrev = () => {
    if (currentIdx > 0) {
      const prev = allTopics[currentIdx - 1];
      handleTopicSelect(prev.unit, prev.topic);
    }
  };

  return (
    <div className="app">
      {/* Overlay for mobile */}
      {isMobile && sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      <Sidebar
        units={units}
        selectedTopic={selectedTopic}
        onTopicSelect={handleTopicSelect}
        onPlanClick={handlePlanClick}
        onDownloadsClick={handleDownloadsClick}
        showPlan={showPlan}
        showDownloads={showDownloads}
        isOpen={sidebarOpen}
        onToggle={toggleSidebar}
        lang={lang}
        setLang={setLang}
      />

      <main className={`main-content ${sidebarOpen && !isMobile ? '' : 'full'}`}>
        {/* Toggle button — always visible */}
        <button
          className={`menu-toggle-btn ${sidebarOpen && !isMobile ? 'shifted' : ''}`}
          onClick={toggleSidebar}
          title={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
        >
          {sidebarOpen && !isMobile ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <line x1="9" y1="3" x2="9" y2="21" />
              <polyline points="15 8 12 12 15 16" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>

        {showPlan ? (
          <TeachingPlan />
        ) : showDownloads ? (
          <Downloads />
        ) : selectedTopic ? (
          <Content
            unit={selectedUnit}
            topic={selectedTopic}
            lang={lang}
            onNext={currentIdx < allTopics.length - 1 ? goNext : null}
            onPrev={currentIdx > 0 ? goPrev : null}
            nextTitle={currentIdx < allTopics.length - 1 ? allTopics[currentIdx + 1].topic.title : null}
            prevTitle={currentIdx > 0 ? allTopics[currentIdx - 1].topic.title : null}
          />
        ) : (
          <div className="welcome">
            <div className="welcome-icon">📖</div>
            <h1>Data Structures Notes</h1>
            <h2>डेटा स्ट्रक्चर्स नोट्स</h2>
            <p className="welcome-sub">BCA 2nd Semester — 1 Month Complete Course</p>
            <div className="welcome-cards">
              {units.map(unit => (
                <div
                  key={unit.id}
                  className="welcome-card"
                  style={{ borderTopColor: unit.color }}
                  onClick={() => handleTopicSelect(unit, unit.topics[0])}
                >
                  <span className="welcome-card-icon">{unit.icon}</span>
                  <h3>{unit.title}</h3>
                  <p>{unit.subtitle}</p>
                  <p className="hindi-text">{unit.subtitleHi}</p>
                  <span className="welcome-card-days">{unit.days}</span>
                </div>
              ))}
            </div>
            <div className="welcome-actions">
              <button className="plan-btn" onClick={handlePlanClick}>
                Teaching Plan / शिक्षण योजना
              </button>
              <button className="plan-btn download-page-btn" onClick={handleDownloadsClick}>
                Download PDFs / PDF डाउनलोड
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
