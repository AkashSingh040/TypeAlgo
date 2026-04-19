import { Fragment, useCallback, useEffect, useRef, useState } from 'react';

function charClass(index, expectedChar, typed) {
  if (index >= typed.length) return 'ref-char ref-char--pending';
  return typed[index] === expectedChar ? 'ref-char ref-char--ok' : 'ref-char ref-char--bad';
}

export function TypingTestArea({ title, code, value, onValueChange, disabled, focusNonce }) {
  const chars = Array.from(code);
  const surfaceRef = useRef(null);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (disabled) return;
    const id = requestAnimationFrame(() => surfaceRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [code, disabled, focusNonce]);

  const applyNext = useCallback(
    (next) => {
      if (disabled) return;
      const clamped = next.slice(0, code.length);
      onValueChange(clamped);
    },
    [code.length, disabled, onValueChange],
  );

  const onKeyDown = useCallback(
    (e) => {
      if (disabled) return;

      if (e.ctrlKey || e.metaKey) {
        if (e.key.toLowerCase() === 'v') return;
        e.preventDefault();
        return;
      }

      if (e.key === 'Backspace') {
        e.preventDefault();
        if (value.length > 0) applyNext(value.slice(0, -1));
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        if (value.length < code.length) applyNext(value + '\n');
        return;
      }

      if (e.key === 'Tab') {
        e.preventDefault();
        if (value.length >= code.length) return;
        const expected = code[value.length];
        if (expected === '\t') applyNext(value + '\t');
        else if (expected === ' ') applyNext(value + ' ');
        return;
      }

      if (e.key.length === 1 && !e.altKey) {
        e.preventDefault();
        if (value.length < code.length) applyNext(value + e.key);
      }
    },
    [applyNext, code, disabled, value],
  );

  const onPaste = useCallback(
    (e) => {
      if (disabled) return;
      e.preventDefault();
      const text = e.clipboardData.getData('text').replace(/\r\n/g, '\n');
      let combined = value;
      for (const ch of text) {
        if (combined.length >= code.length) break;
        combined += ch;
      }
      applyNext(combined);
    },
    [applyNext, code.length, disabled, value],
  );

  const showCursor = focused && !disabled && value.length <= chars.length;

  return (
    <section className="typing-test-area" aria-label="Typing test">
      <h2>{title}</h2>
      <p className="typing-hint">Click below and retype the snippet. Gray = not yet typed, green = match, red = typo.</p>
      <pre
        ref={surfaceRef}
        className="typing-surface"
        tabIndex={disabled ? -1 : 0}
        role="textbox"
        aria-multiline="true"
        aria-label="Type the algorithm code here"
        spellCheck={false}
        onKeyDown={onKeyDown}
        onPaste={onPaste}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      >
        <code>
          {chars.map((ch, i) => (
            <Fragment key={i}>
              {i === value.length && showCursor ? <span className="typing-cursor" aria-hidden="true" /> : null}
              <span className={charClass(i, ch, value)}>{ch}</span>
            </Fragment>
          ))}
          {value.length === chars.length && showCursor ? (
            <span className="typing-cursor typing-cursor--end" aria-hidden="true" />
          ) : null}
        </code>
      </pre>
    </section>
  );
}
