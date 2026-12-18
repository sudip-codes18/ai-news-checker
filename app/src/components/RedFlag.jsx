// src/components/RedFlag.jsx
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export default function RedFlag({ rows }) {
  const seen = new Set();
  const flags = rows.map((row) => {
    let label, why;
    if (row.signal) { label = row.signal.name; why = row.signal.why; }
    else if (row.shouty) { label = 'Shouty formatting'; why = 'All-caps writing is a persuasion tool, not evidence.'; }
    else { label = 'Excessive punctuation'; why = 'Repeated exclamation marks are an emotional amplifier, not information.'; }
    if (seen.has(label)) return null;
    seen.add(label);
    return { label, why, raw: row.raw };
  }).filter(Boolean);

  return (
    <ul className="flags">
      {flags.map((f, i) => (
        <li key={i}>
          <b>{f.label}.</b> {f.why} <span className="where">"{esc(f.raw.slice(0, 80))}{f.raw.length > 80 ? '…' : ''}"</span>
        </li>
      ))}
    </ul>
  );
}
