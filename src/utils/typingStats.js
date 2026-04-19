/**
 * Character-by-character accuracy against the target code.
 * accuracy = (correct / total_characters) * 100
 * @param {string} original
 * @param {string} typed
 * @returns {number} percentage 0–100
 */
export function calculateAccuracy(original, typed) {
  const total = original.length;
  if (total === 0) return 100;

  let correct = 0;
  for (let i = 0; i < total; i++) {
    if (typed[i] === original[i]) correct++;
  }
  return (correct / total) * 100;
}

/**
 * WPM using the standard "5 characters = 1 word" rule.
 * words = characters_typed / 5
 * time_in_minutes = time_in_seconds / 60
 * WPM = words / time_in_minutes
 * @param {number} charactersTyped
 * @param {number} timeSeconds
 * @returns {number}
 */
export function calculateWPM(charactersTyped, timeSeconds) {
  const words = charactersTyped / 5;
  const timeInMinutes = timeSeconds / 60;
  if (timeInMinutes <= 0) return 0;
  return words / timeInMinutes;
}

/**
 * @param {number} startMs from performance.now() or Date.now()
 * @param {number} endMs
 * @returns {number} seconds with a small floor to avoid unstable WPM at the very start
 */
export function elapsedSeconds(startMs, endMs) {
  const raw = (endMs - startMs) / 1000;
  return Math.max(raw, 1e-6);
}
