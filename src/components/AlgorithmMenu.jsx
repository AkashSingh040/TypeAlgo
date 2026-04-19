export function AlgorithmMenu({ algorithms, onSelect }) {
  return (
    <div className="algorithm-menu">
      <h2>Pick an algorithm</h2>
      <p className="hint">You will retype its C++ snippet. The timer starts on your first keypress.</p>
      <div className="algorithm-buttons">
        {algorithms.map((algo) => (
          <button key={algo.name} type="button" className="btn btn-primary" onClick={() => onSelect(algo)}>
            {algo.name}
          </button>
        ))}
      </div>
    </div>
  );
}
