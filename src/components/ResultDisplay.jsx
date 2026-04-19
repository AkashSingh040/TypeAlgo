export function ResultDisplay({ timeSeconds, accuracyPercent, wpm }) {
  return (
    <section className="results" aria-live="polite">
      <h3>Results</h3>
      <ul className="result-stats">
        <li>
          <span className="stat-label">Time</span>
          <span className="stat-value">{timeSeconds.toFixed(2)} s</span>
        </li>
        <li>
          <span className="stat-label">Accuracy</span>
          <span className="stat-value">{accuracyPercent.toFixed(1)}%</span>
        </li>
        <li>
          <span className="stat-label">WPM</span>
          <span className="stat-value">{wpm.toFixed(1)}</span>
        </li>
      </ul>
    </section>
  );
}
