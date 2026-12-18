// src/components/Techniques.jsx
export default function Techniques() {
  const techniques = [
    { title: 'Read laterally', body: "Don't stay on the page. Open new tabs and see what trusted sources say about the claim — and about the site publishing it. This is what professional fact-checkers do first." },
    { title: 'Check the source', body: 'Who runs the site? Real newsrooms show a masthead, bylines, and contact info. Lookalike domains imitating trusted brands are common.' },
    { title: 'Reverse-search the image', body: 'Right-click the photo and search it on Google Images or TinEye. Old photos recycled into new stories are the top giveaway of fakes.' },
    { title: 'Check the date', body: 'Real stories recirculate years later as if they just happened. Always confirm when the event took place.' },
    { title: 'Notice your emotions', body: 'Strong outrage or fear is a feature of manipulative content, not a bug. If a post makes you want to share it instantly, slow down.' },
    { title: 'Consult fact-checkers', body: 'Reuters, AP, Snopes, and PolitiFact may have already done the work. Search the claim plus "fact check" before sharing.' }
  ];

  return (
    <section className="section">
      <h3>Verify like a fact-checker</h3>
      <div className="techniques">
        {techniques.map((t, i) => (
          <div key={i} className="technique">
            <h4>{t.title}</h4>
            <p>{t.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}