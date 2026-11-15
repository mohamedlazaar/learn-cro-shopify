import React from 'react';

interface MarkdownCodePreviewProps {
  content: string;
}

/**
 * Lightweight, safe renderer for student technical recommendations
 * containing markdown headings/bullets, inline code, and fenced code blocks.
 */
export const MarkdownCodePreview: React.FC<MarkdownCodePreviewProps> = ({ content }) => {
  if (!content.trim()) {
    return (
      <div className="tr-preview-empty">
        Nothing written yet. Switch to <strong>Write</strong> or click <strong>Insert Starter Code</strong> to test a fix.
      </div>
    );
  }

  // Split by fenced code blocks ```lang ... ```
  const segments = content.split(/(```[\s\S]*?```)/g);

  const renderInline = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={idx}>{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code key={idx} className="tr-inline-code">
            {part.slice(1, -1)}
          </code>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  return (
    <div className="tr-preview">
      {segments.map((seg, idx) => {
        if (seg.startsWith('```') && seg.endsWith('```')) {
          const inner = seg.slice(3, -3);
          const firstNewline = inner.indexOf('\n');
          const lang = firstNewline !== -1 ? inner.slice(0, firstNewline).trim() : '';
          const code = firstNewline !== -1 ? inner.slice(firstNewline + 1) : inner;
          return (
            <div key={idx} className="tr-code-block">
              {lang && <div className="tr-code-lang">{lang}</div>}
              <pre>
                <code>{code.trim()}</code>
              </pre>
            </div>
          );
        }

        const lines = seg.split('\n').filter((l) => l.trim().length > 0);
        return (
          <div key={idx} className="tr-prose">
            {lines.map((line, lIdx) => {
              const trimmed = line.trim();
              if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                return (
                  <div key={lIdx} className="tr-bullet">
                    <span>•</span>
                    <div>{renderInline(trimmed.slice(2))}</div>
                  </div>
                );
              }
              return (
                <p key={lIdx} className="tr-line">
                  {renderInline(trimmed)}
                </p>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
