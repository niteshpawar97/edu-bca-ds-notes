import { useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { downloadTopicPDF } from '../utils/pdfGenerator';
import './Content.css';

function getCalloutType(text) {
  if (!text) return null;
  const t = text.trimStart();
  if (t.startsWith('Yaad Rakho') || t.startsWith('याद रखो')) return 'remember';
  if (t.startsWith('Socho Aise') || t.startsWith('सोचो ऐसे')) return 'analogy';
  if (t.startsWith('Tip') || t.startsWith('टिप')) return 'tip';
  if (t.startsWith('Example') || t.startsWith('उदाहरण')) return 'example';
  if (t.startsWith('Warning') || t.startsWith('ध्यान')) return 'warning';
  if (t.startsWith('Question') || t.startsWith('सवाल')) return 'question';
  return null;
}

const calloutConfig = {
  remember: { icon: '🎯', label: 'Yaad Rakho!', color: '#6366f1', bg: '#eef2ff' },
  analogy: { icon: '💡', label: 'Socho Aise...', color: '#059669', bg: '#ecfdf5' },
  tip: { icon: '✨', label: 'Tip', color: '#8b5cf6', bg: '#f5f3ff' },
  example: { icon: '📝', label: 'Example', color: '#d97706', bg: '#fffbeb' },
  warning: { icon: '⚠️', label: 'Dhyan Do!', color: '#dc2626', bg: '#fef2f2' },
  question: { icon: '❓', label: 'Sawaal', color: '#0284c7', bg: '#f0f9ff' },
};

const markdownComponents = {
  code({ node, inline, className, children, ...props }) {
    const match = /language-(\w+)/.exec(className || '');
    return !inline && match ? (
      <SyntaxHighlighter
        style={oneDark}
        language={match[1]}
        PreTag="div"
        customStyle={{ borderRadius: '10px', fontSize: '14px', padding: '20px', margin: '16px 0' }}
        {...props}
      >
        {String(children).replace(/\n$/, '')}
      </SyntaxHighlighter>
    ) : !inline ? (
      <pre className="code-block"><code {...props}>{children}</code></pre>
    ) : (
      <code className="inline-code" {...props}>{children}</code>
    );
  },
  blockquote({ children }) {
    const textContent = children
      ?.map(c => {
        if (typeof c === 'string') return c;
        if (c?.props?.children) {
          const inner = c.props.children;
          if (typeof inner === 'string') return inner;
          if (Array.isArray(inner)) return inner.map(i => typeof i === 'string' ? i : i?.props?.children || '').join('');
        }
        return '';
      })
      .join('') || '';

    const type = getCalloutType(textContent);
    if (type) {
      const cfg = calloutConfig[type];
      return (
        <div className={`callout callout-${type}`} style={{ background: cfg.bg, borderLeftColor: cfg.color }}>
          <div className="callout-header" style={{ color: cfg.color }}>
            <span className="callout-icon">{cfg.icon}</span>
            <span className="callout-label">{cfg.label}</span>
          </div>
          <div className="callout-body">{children}</div>
        </div>
      );
    }
    return <blockquote className="custom-blockquote">{children}</blockquote>;
  },
  table({ children }) {
    return <div className="table-wrapper"><table>{children}</table></div>;
  },
  h2({ children }) { return <h2 className="section-heading">{children}</h2>; },
  h3({ children }) { return <h3 className="subsection-heading">{children}</h3>; },
  hr() { return <div className="content-divider"></div>; },
  strong({ children }) { return <strong className="highlight-text">{children}</strong>; }
};

function Content({ unit, topic, lang, onNext, onPrev, nextTitle, prevTitle }) {
  const contentBodyRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    if (!contentBodyRef.current) return;
    setDownloading(true);
    try {
      await downloadTopicPDF(contentBodyRef.current, {
        unitTitle: `${unit.title}: ${unit.subtitle}`,
        unitIcon: unit.icon,
        topicTitle: topic.title,
        topicTitleHi: topic.titleHi,
        day: topic.day,
      });
    } catch (err) {
      console.error('PDF generation failed:', err);
    }
    setDownloading(false);
  };

  return (
    <div className="content">
      {/* Top Bar */}
      <div className="content-topbar" style={{ borderBottomColor: unit.color + '40' }}>
        <div className="content-breadcrumb">
          <span className="breadcrumb-unit" style={{ background: unit.color + '15', color: unit.color }}>
            {unit.icon} {unit.title}
          </span>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-day">{topic.day}</span>
          <button
            className="download-btn"
            onClick={handleDownload}
            disabled={downloading}
            title="Download PDF"
          >
            {downloading ? (
              <span className="download-spinner"></span>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Topic Header */}
      <div className="content-header" style={{ borderLeftColor: unit.color }}>
        <h1>{topic.title}</h1>
        <p className="content-header-hi">{topic.titleHi}</p>
      </div>

      {/* Markdown Content */}
      <div className="content-body" ref={contentBodyRef} id={`pdf-render-${topic.id}`}>
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
          {topic.content}
        </ReactMarkdown>
      </div>

      {/* Navigation */}
      <div className="content-nav">
        {onPrev ? (
          <button className="nav-btn prev" onClick={onPrev}>
            <span className="nav-label">Previous</span>
            <span className="nav-title">{prevTitle}</span>
          </button>
        ) : <div />}
        {onNext ? (
          <button className="nav-btn next" onClick={onNext}>
            <span className="nav-label">Next</span>
            <span className="nav-title">{nextTitle}</span>
          </button>
        ) : <div />}
      </div>
    </div>
  );
}

export default Content;
