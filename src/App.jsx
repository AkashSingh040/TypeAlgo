import { useCallback, useMemo, useState } from 'react';
import { algorithms } from './algorithms';
import { AlgorithmMenu } from './components/AlgorithmMenu';
import { TypingTestArea } from './components/TypingTestArea';
import { ResultDisplay } from './components/ResultDisplay';
import { calculateAccuracy, calculateWPM, elapsedSeconds } from './utils/typingStats';
import './App.css';

export default function App() {
  const [selected, setSelected] = useState(null);
  const [input, setInput] = useState('');
  const [started, setStarted] = useState(false);
  const [complete, setComplete] = useState(false);
  const [startTimeMs, setStartTimeMs] = useState(null);
  const [endTimeMs, setEndTimeMs] = useState(null);
  const [focusNonce, setFocusNonce] = useState(0);

  const targetCode = selected?.code ?? '';

  const stats = useMemo(() => {
    if (!complete || startTimeMs == null || endTimeMs == null || !selected) {
      return null;
    }
    const timeSec = elapsedSeconds(startTimeMs, endTimeMs);
    const accuracy = calculateAccuracy(selected.code, input);
    const wpm = calculateWPM(input.length, timeSec);
    return { timeSec, accuracy, wpm };
  }, [complete, startTimeMs, endTimeMs, selected, input]);

  const resetTest = useCallback(() => {
    setInput('');
    setStarted(false);
    setComplete(false);
    setStartTimeMs(null);
    setEndTimeMs(null);
    setFocusNonce((n) => n + 1);
  }, []);

  const goToMenu = useCallback(() => {
    setSelected(null);
    resetTest();
  }, [resetTest]);

  const handleSelect = useCallback(
    (algo) => {
      setSelected(algo);
      resetTest();
    },
    [resetTest],
  );

  const handleValueChange = useCallback(
    (nextRaw) => {
      if (complete || !selected) return;

      const next = nextRaw.slice(0, selected.code.length);
      const now = performance.now();

      if (next.length === 0) {
        setInput('');
        setStarted(false);
        setStartTimeMs(null);
        setEndTimeMs(null);
        setComplete(false);
        return;
      }

      if (!started) {
        setStarted(true);
        setStartTimeMs(now);
      }

      setInput(next);

      if (next.length === selected.code.length) {
        setComplete(true);
        setEndTimeMs(performance.now());
      }
    },
    [complete, selected, started],
  );

  if (!selected) {
    return (
      <div className="app">
        <header className="app-header">
          <h1>TypeAlgo</h1>
          <p className="tagline">Algorithm typing speed test</p>
        </header>
        <main className="app-main">
          <AlgorithmMenu algorithms={algorithms} onSelect={handleSelect} />
        </main>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>TypeAlgo</h1>
        <p className="tagline">{selected.name}</p>
      </header>
      <main className="app-main">
        <TypingTestArea
          title={selected.name}
          code={targetCode}
          value={input}
          onValueChange={handleValueChange}
          disabled={complete}
          focusNonce={focusNonce}
        />

        {stats && <ResultDisplay timeSeconds={stats.timeSec} accuracyPercent={stats.accuracy} wpm={stats.wpm} />}

        <div className="actions">
          <button type="button" className="btn" onClick={resetTest}>
            Restart Test
          </button>
          <button type="button" className="btn" onClick={goToMenu}>
            Back to Menu
          </button>
        </div>
      </main>
    </div>
  );
}
