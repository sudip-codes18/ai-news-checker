
import ClaimCard from './ClaimCard';
import RedFlag from './RedFlag';
import MarkupText from './MarkupText';

export default function Report({ report, text }) {
  const { verdict, title, blurb, claimRows, flagRows, sourceCount } = report;

  const V = {
    false: 'v-false',
    misleading: 'v-mislead',
    mixed: 'v-mixed',
    supported: 'v-credible'
  }[verdict];

  return (
    <section className="report">
      <div className="report-head">
        <div className={`stamp ${V} stamped`}>{title}</div>

        <div className="bottomline">
          <h2>Verdict: {title}</h2>
          <p>{blurb}</p>

          <div className="stats">
            <div className="stat">
              <b>{claimRows.length || text.split(/(?<=[.!?…])\s+/).length}</b>
              <span>claims checked</span>
            </div>

            <div className="stat">
              <b>{sourceCount}</b>
              <span>sources cited</span>
            </div>

            <div className="stat">
              <b>{flagRows.length}</b>
              <span>red flags</span>
            </div>
          </div>
        </div>
      </div>

      <section className="section">
        <h3>Claims we checked</h3>

        <div id="claims-grid">
          {claimRows.length > 0 ? (
            claimRows.map((row) => (
              <ClaimCard key={row.i} row={row} />
            ))
          ) : (
            <p style={{ color: '#55666D', fontStyle: 'italic' }}>
              No known claims detected in the text.
            </p>
          )}
        </div>
      </section>

      <section className="section">
        <h3>Red flags we noticed</h3>

        {flagRows.length > 0 ? (
          <RedFlag rows={flagRows} />
        ) : (
          <p style={{ color: '#55666D', fontStyle: 'italic' }}>
            No manipulation patterns detected.
          </p>
        )}
      </section>

      <MarkupText results={report.results} />

      <p className="demo-note">
        This demo runs a rule-based analysis engine entirely in your browser.
        The full build sends each claim to the AI API for extraction and
        cross-references live news and fact-check APIs.
      </p>
    </section>
  );
}
