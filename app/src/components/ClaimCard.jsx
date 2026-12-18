// src/components/ClaimCard.jsx
import { VERDICTS } from '../utils/analyzer';

export default function ClaimCard({ row }) {
  const v = VERDICTS[row.kb.verdict];
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  return (
    <div className="claim">
      <div className="claim-top">
        <span className={`verdict-chip ${v.cls}`}>{v.label}</span>
      </div>
      <blockquote>"{esc(row.raw)}"</blockquote>
      <p className="finding">
        <b>What we found</b>{' '}
        {esc(row.kb.finding)}
      </p>
      <p className="srcline">
        <b>Supporting sources:</b>{' '}
        {row.kb.sources.map((s, i) => (
          <span key={i}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{esc(s.name)}</a>{i < row.kb.sources.length - 1 && ' · '}
          </span>
        ))}
      </p>
    </div>
  );
}