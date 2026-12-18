// src/components/Navbar.jsx
export default function Navbar() {
  return (
    <header>
      <div className="logo">
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
          <circle cx="13" cy="13" r="10" stroke="#1F2A2E" strokeWidth="2.4" />
          <path d="M20.5 20.5 L27 27" stroke="#1F2A2E" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M8.6 13.2 l3 3 l6-6.4" stroke="#2F7A52" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="wordmark">Truth<span>Check</span></div>
      </div>
      <div className="tagline">Check it before you share it. Paste a story, get the evidence.</div>
    </header>
  );
}