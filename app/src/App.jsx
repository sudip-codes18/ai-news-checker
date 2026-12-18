// src/App.jsx
import { useState } from 'react';
import { analyze, SAMPLES, VERDICTS } from './utils/analyzer';
import Navbar from './components/Navbar';
import InputArea from './components/InputArea';
import Progress from './components/Progress';
import Report from './components/Report';
import Techniques from './components/Techniques';
import Pipeline from './components/Pipeline';
import Footer from './components/Footer';

export default function App() {
  const [text, setText] = useState('');
  const [report, setReport] = useState(null);
  const [isChecking, setIsChecking] = useState(false);
  const [status, setStatus] = useState('');
  const [activeTab, setActiveTab] = useState('text');

  const handleCheck = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      setStatus('Paste something to check first.');
      return;
    }
    setStatus('');
    setIsChecking(true);
    setReport(null);

    // Simulate multi-step analysis (replace with real API call later)
    setTimeout(() => {
      setReport(analyze(trimmed));
      setIsChecking(false);
    }, 1400);
  };

  const handleSample = (key) => {
    setText(SAMPLES[key]);
    setActiveTab('text');
    setReport(null);
    setStatus('');
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setReport(null);
    setStatus('');
  };

  return (
    <div className="wrap">
      <Navbar />
      <main>
        <div className="tabs" role="tablist">
          <button className={`tab ${activeTab === 'text' ? 'active' : ''}`} role="tab" aria-pressed={activeTab === 'text'} onClick={() => handleTabChange('text')}>
            Paste article text
          </button>
          <button className={`tab ${activeTab === 'url' ? 'active' : ''}`} role="tab" aria-pressed={activeTab === 'url'} onClick={() => handleTabChange('url')}>
            Check a link
          </button>
        </div>

        <InputArea
          activeTab={activeTab}
          text={text}
          setText={setText}
          handleCheck={handleCheck}
          isChecking={isChecking}
          handleSample={handleSample}
          status={status}
        />

        {isChecking && <Progress />}

        {report && <Report report={report} text={text} />}

        <Techniques />
        <Pipeline />
      </main>
      <Footer />
    </div>
  );
}