// src/components/MarkupText.jsx
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export default function MarkupText({ results }) {
  return (
    <section className="section">
      <h3>The text, marked up</h3>
      <div className="legend">
        <span><span className="swatch" style={{ background: '#F7E4E2', borderBottomColor: '#B3362E' }} /> known false claim</span>
        <span><span className="swatch" style={{ background: '#FFE9A0', borderBottomColor: '#D9B93C' }} /> suspicious wording</span>
        <span><span className="swatch" style={{ background: '#E2EFE7', borderBottomColor: '#2F7A52' }} /> supported claim</span>
      </div>
      <div className="readview">
        {results.map((row) => {
          const safe = esc(row.raw);
          if (row.kb && row.kb.verdict === 'false') return <mark key={row.i} className="m-flag">{safe}</mark>;
          if (row.kb && row.kb.verdict === 'supported') return <mark key={row.i} className="m-good">{safe}</mark>;
          if (row.kb) return <mark key={row.i} className="m-flag" style={{ background: '#F6EDD6', borderBottomColor: '#D9B93C' }}>{safe}</mark>;
          if (row.signal || row.shouty) return <mark key={row.i} className="m-susp">{safe}</mark>;
          return <span key={row.i}>{safe}</span>;
        })}
      </div>
    </section>
  );
}