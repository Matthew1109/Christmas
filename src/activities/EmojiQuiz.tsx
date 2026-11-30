import { useState, type FormEvent } from 'react';
import { clues } from '../content/activities/emoji';

const norm = (s: string) => s.trim().toLowerCase();

export default function EmojiQuiz() {
  const [i, setI] = useState(0);
  const [guess, setGuess] = useState('');
  const [result, setResult] = useState<boolean | null>(null);
  if (clues.length === 0) return null;
  if (i >= clues.length) return null;
  const c = clues[i];
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setResult(norm(guess) === norm(c.answer));
  };
  return (
    <form className="list" onSubmit={submit}>
      <p className="emoji">{c.clue}</p>
      <input value={guess} onChange={(e) => { setGuess(e.target.value); setResult(null); }} aria-label="answer" />
      <button className="btn" type="submit">{result === null ? 'OK' : result ? '✓' : '✗'}</button>
      {result && (
        <button className="btn next" type="button" onClick={() => { setI(i + 1); setGuess(''); setResult(null); }}>&gt;</button>
      )}
    </form>
  );
}
