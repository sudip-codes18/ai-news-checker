// src/components/Pipeline.jsx
export default function Pipeline() {
  const nodes = [
    { title: 'React front-end', body: 'You submit text or a URL.' },
    { title: 'Express API', body: 'The /api/check endpoint fetches URLs and extracts article text server-side.' },
    { title: 'AI claim analysis', body: 'The AI API splits the text into atomic claims and scores how check-worthy each one is.' },
    { title: 'Fact-check & news APIs', body: 'Each claim is cross-referenced against trusted news and existing fact-checks.' },
    { title: 'MongoDB', body: 'Every report is stored, so repeat checks are instant and build a public ledger.' }
  ];

  return (
    <section className="section">
      <h3>How TruthCheck works under the hood</h3>
      <div className="pipe">
        {nodes.map((node, i) => (
          <div key={i} className="node">
            <h4>{node.title}</h4>
            <p>{node.body}</p>
            {i < nodes.length - 1 && <span className="arrow">→</span>}
          </div>
        ))}
      </div>
      <p className="demo-note">Hackathon stack: MongoDB · Express · React · Node.js + an AI API for claim analysis + news/fact-check APIs.</p>
    </section>
  );
}