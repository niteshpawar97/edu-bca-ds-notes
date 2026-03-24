import { useState } from 'react';
import './Sidebar.css';

function Sidebar({ units, selectedTopic, onTopicSelect, onPlanClick, onDownloadsClick, showPlan, showDownloads, isOpen, onToggle, lang, setLang }) {
  const [expandedUnit, setExpandedUnit] = useState(null);

  const toggleUnit = (unitId) => {
    setExpandedUnit(expandedUnit === unitId ? null : unitId);
  };

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-header-text">
          <h2>DS Notes</h2>
          <p>BCA 2nd Sem</p>
        </div>
        <button className="sidebar-close-btn" onClick={onToggle} title="Close sidebar">
          ✕
        </button>
      </div>

      {/* Language Toggle */}
      <div className="lang-toggle">
        <button className={lang === 'both' ? 'active' : ''} onClick={() => setLang('both')}>
          Both
        </button>
        <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>
          EN
        </button>
        <button className={lang === 'hi' ? 'active' : ''} onClick={() => setLang('hi')}>
          HI
        </button>
      </div>

      {/* Actions */}
      <div className="sidebar-actions">
        <div
          className={`sidebar-action ${showPlan ? 'active' : ''}`}
          onClick={onPlanClick}
        >
          <span className="action-icon">📅</span>
          <span>Teaching Plan</span>
        </div>
        <div
          className={`sidebar-action ${showDownloads ? 'active' : ''}`}
          onClick={onDownloadsClick}
        >
          <span className="action-icon">📥</span>
          <span>Download PDFs</span>
        </div>
      </div>

      {/* Units */}
      <nav className="sidebar-nav">
        {units.map(unit => (
          <div key={unit.id} className="sidebar-unit">
            <div
              className="sidebar-unit-header"
              onClick={() => toggleUnit(unit.id)}
              style={{ borderLeftColor: unit.color }}
            >
              <span className="unit-icon">{unit.icon}</span>
              <div className="unit-info">
                <span className="unit-title">{unit.title}: {unit.subtitle}</span>
                <span className="unit-days">{unit.days}</span>
              </div>
              <span className={`arrow ${expandedUnit === unit.id ? 'open' : ''}`}>▸</span>
            </div>

            {expandedUnit === unit.id && (
              <div className="sidebar-topics">
                {unit.topics.map(topic => (
                  <div
                    key={topic.id}
                    className={`sidebar-topic ${selectedTopic?.id === topic.id ? 'active' : ''}`}
                    onClick={() => onTopicSelect(unit, topic)}
                  >
                    <span className="topic-day">{topic.day}</span>
                    <span className="topic-title">{topic.title}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>Made for Teaching</p>
      </div>
    </aside>
  );
}

export default Sidebar;
