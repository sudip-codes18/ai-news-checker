
export default function InputArea({
  activeTab,
  text,
  setText,
  handleCheck,
  isChecking,
  handleSample,
  status
}) {
  return (
    <>
      {activeTab === "text" ? (
        <textarea
          id="article"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste a news article, a viral post, or just a headline here…"
          rows={6}
        />
      ) : (
        <>
          <input
            type="url"
            id="url"
            placeholder="https://example.com/news/story…"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <p className="hint" style={{ marginTop: 8 }}>
            In the full build, the Express server fetches the page and extracts the article text server-side.
          </p>
        </>
      )}

      <div className="inputbar">
        <button onClick={handleCheck} disabled={isChecking} className="checkbtn">
          {isChecking ? "Checking…" : "Check it"}
        </button>

        {status && <span className="hint">{status}</span>}
      </div>

      <div className="samples">
        <div className="samples-label">
          No story handy? Load a sample:
        </div>

        <div className="chips">
          <button className="chip" onClick={() => handleSample("viral")}>
            Viral WhatsApp forward
          </button>

          <button className="chip" onClick={() => handleSample("credible")}>
            Credible science report
          </button>

          <button className="chip" onClick={() => handleSample("mixed")}>
            Half-true wellness post
          </button>
        </div>
      </div>
    </>
  );
}
