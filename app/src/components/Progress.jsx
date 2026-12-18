// src/components/Progress.jsx
const STEPS = [
  'Splitting the text into individual claims…',
  'Matching claims against our fact database…',
  'Scoring manipulation signals…',
  'Weighing the evidence and writing the report…'
];

export default function Progress() {
  return (
    <div className="progress">
      <ol>
        {STEPS.map((step, i) => (
          <li key={i} className="active" aria-live="polite">
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}