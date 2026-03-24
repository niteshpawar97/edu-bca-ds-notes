import { useState, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import html2pdf from 'html2pdf.js';
import { units } from '../data/units';
import './Downloads.css';

// Build day-wise map
function buildDayMap() {
  const dayMap = {};
  units.forEach(unit => {
    unit.topics.forEach(topic => {
      // Handle "Day 5-6", "Day 13-14", "Day 16-18" ranges
      const match = topic.day.match(/Day\s+(\d+)(?:\s*-\s*(\d+))?/);
      if (!match) return;
      const start = parseInt(match[1]);
      const end = match[2] ? parseInt(match[2]) : start;
      for (let d = start; d <= end; d++) {
        const key = `Day ${d}`;
        if (!dayMap[key]) dayMap[key] = { day: key, topics: [], unit };
        dayMap[key].topics.push({ topic, unit });
      }
    });
  });
  return dayMap;
}

const dayMap = buildDayMap();
const weeks = [
  { week: 1, days: Array.from({ length: 6 }, (_, i) => `Day ${i + 1}`), color: '#6366f1', label: 'Week 1 — Stack, Queue & DS' },
  { week: 2, days: Array.from({ length: 6 }, (_, i) => `Day ${i + 7}`), color: '#8b5cf6', label: 'Week 2 — Linked Lists' },
  { week: 3, days: Array.from({ length: 6 }, (_, i) => `Day ${i + 13}`), color: '#059669', label: 'Week 3 — Trees' },
  { week: 4, days: Array.from({ length: 6 }, (_, i) => `Day ${i + 19}`), color: '#d97706', label: 'Week 4 — Sorting, Searching, Graphs' },
];

const PDF_STYLES = `
<style>
  * { box-sizing: border-box; }
  body { font-family: 'Segoe UI', Arial, sans-serif; font-size: 13px; line-height: 1.7; color: #1e293b; }
  .pdf-header { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; padding: 20px 28px; border-radius: 0 0 12px 12px; margin-bottom: 20px; }
  .pdf-header h1 { font-size: 22px; margin: 0 0 4px; font-weight: 700; }
  .pdf-header p { margin: 0; font-size: 13px; opacity: 0.9; }
  .pdf-header .meta { display: flex; gap: 16px; margin-top: 8px; font-size: 11px; opacity: 0.85; }
  .pdf-content { padding: 0 28px 20px; }
  h2 { font-size: 18px; color: #6366f1; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px; margin: 24px 0 12px; }
  h3 { font-size: 15px; color: #1e293b; margin: 18px 0 8px; }
  p { margin: 6px 0; }
  table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 12px; }
  th { background: #f1f5f9; padding: 8px 10px; text-align: left; font-weight: 600; border: 1px solid #e2e8f0; }
  td { padding: 6px 10px; border: 1px solid #e2e8f0; }
  pre { background: #1e293b; color: #e2e8f0; padding: 14px; border-radius: 8px; font-size: 11.5px; line-height: 1.5; overflow-x: auto; white-space: pre-wrap; word-wrap: break-word; font-family: 'Consolas', monospace; }
  code { font-family: 'Consolas', monospace; font-size: 12px; }
  p code, li code { background: #eff6ff; color: #3b82f6; padding: 1px 5px; border-radius: 3px; }
  .callout { border-left: 4px solid; border-radius: 0 8px 8px 0; padding: 10px 14px; margin: 12px 0; font-size: 12.5px; }
  .callout-remember { background: #eef2ff; border-color: #6366f1; }
  .callout-analogy { background: #ecfdf5; border-color: #059669; }
  .callout-tip { background: #f5f3ff; border-color: #8b5cf6; }
  .callout-example { background: #fffbeb; border-color: #d97706; }
  .callout-warning { background: #fef2f2; border-color: #dc2626; }
  .callout-label { font-weight: 700; font-size: 12px; margin-bottom: 3px; }
  blockquote { border-left: 3px solid #e2e8f0; background: #f8fafc; padding: 8px 14px; margin: 10px 0; border-radius: 0 6px 6px 0; }
  strong { color: #0f172a; }
  hr { border: none; height: 2px; background: linear-gradient(90deg, #6366f1, #a855f7, transparent); margin: 18px 0; }
  ul, ol { padding-left: 20px; margin: 6px 0; }
  li { margin-bottom: 3px; }
  .pdf-footer { text-align: center; padding: 14px; font-size: 10px; color: #94a3b8; border-top: 1px solid #e2e8f0; margin-top: 20px; }
  .topic-sep { page-break-before: always; margin-top: 30px; padding-top: 16px; border-top: 2px solid #6366f1; }
  .topic-sep.first { page-break-before: avoid; margin-top: 0; border-top: none; }
</style>
`;

function Downloads() {
  const [downloading, setDownloading] = useState({});

  const handleDayDownload = async (dayKey) => {
    const data = dayMap[dayKey];
    if (!data || data.topics.length === 0) return;

    setDownloading(prev => ({ ...prev, [dayKey]: true }));

    try {
      // Render each topic's markdown to HTML
      let topicsHTML = '';
      for (let i = 0; i < data.topics.length; i++) {
        const { topic, unit } = data.topics[i];

        // Simple markdown-to-html: render via a temp div
        const tempDiv = document.createElement('div');
        tempDiv.style.cssText = 'position:absolute;left:-9999px;width:800px;';
        document.body.appendChild(tempDiv);

        await new Promise(resolve => {
          const root = createRoot(tempDiv);
          root.render(
            createElement(ReactMarkdown, {
              remarkPlugins: [remarkGfm],
              components: {
                code({ inline, className, children, ...props }) {
                  return !inline
                    ? createElement('pre', null, createElement('code', props, children))
                    : createElement('code', props, children);
                },
                blockquote({ children }) {
                  return createElement('blockquote', null, children);
                }
              }
            }, topic.content)
          );
          setTimeout(() => {
            topicsHTML += `
              <div class="topic-sep ${i === 0 ? 'first' : ''}">
                <h2 style="color: ${unit.color}; font-size: 20px; border-bottom: 2px solid ${unit.color}40; padding-bottom: 6px;">
                  ${unit.icon} ${topic.title}
                </h2>
                <p style="color: #8b5cf6; font-size: 13px; margin-bottom: 14px;">${topic.titleHi}</p>
                ${tempDiv.innerHTML}
              </div>
            `;
            root.unmount();
            document.body.removeChild(tempDiv);
            resolve();
          }, 150);
        });
      }

      const allTopicNames = data.topics.map(t => t.topic.title).join(' | ');
      const html = `
        ${PDF_STYLES}
        <div class="pdf-header">
          <h1>${dayKey} — Data Structures Notes</h1>
          <p>${allTopicNames}</p>
          <div class="meta">
            <span>${data.topics.length} Topic${data.topics.length > 1 ? 's' : ''}</span>
            <span>BCA 2nd Semester</span>
          </div>
        </div>
        <div class="pdf-content">
          ${topicsHTML}
        </div>
        <div class="pdf-footer">
          DS Notes — ${dayKey} | Data Structures BCA 2nd Semester
        </div>
      `;

      const container = document.createElement('div');
      container.innerHTML = html;

      await html2pdf()
        .set({
          margin: [8, 8, 12, 8],
          filename: `${dayKey.replace(/\s+/g, '-')}_DS-Notes.pdf`,
          image: { type: 'jpeg', quality: 0.95 },
          html2canvas: { scale: 2, useCORS: true, letterRendering: true },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
          pagebreak: { mode: ['css', 'legacy'] }
        })
        .from(container)
        .save();
    } catch (err) {
      console.error('PDF error:', err);
    }

    setDownloading(prev => ({ ...prev, [dayKey]: false }));
  };

  return (
    <div className="downloads">
      <div className="downloads-header">
        <h1>Download PDFs</h1>
        <p className="downloads-sub">Day-wise PDF download karke students ko share karo</p>
      </div>

      <div className="downloads-weeks">
        {weeks.map(week => (
          <div key={week.week} className="dl-week">
            <div className="dl-week-header" style={{ background: week.color }}>
              <h2>Week {week.week}</h2>
              <p>{week.label}</p>
            </div>
            <div className="dl-days">
              {week.days.map(dayKey => {
                const data = dayMap[dayKey];
                if (!data || data.topics.length === 0) return null;
                return (
                  <div key={dayKey} className="dl-day">
                    <div className="dl-day-info">
                      <span className="dl-day-badge" style={{ background: week.color + '15', color: week.color }}>
                        {dayKey}
                      </span>
                      <div className="dl-day-topics">
                        {data.topics.map(t => (
                          <span key={t.topic.id} className="dl-topic-chip">
                            {t.topic.title}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button
                      className="dl-btn"
                      style={{ background: week.color }}
                      onClick={() => handleDayDownload(dayKey)}
                      disabled={downloading[dayKey]}
                    >
                      {downloading[dayKey] ? (
                        <span className="dl-spinner"></span>
                      ) : (
                        <>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                          </svg>
                          PDF
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Downloads;
