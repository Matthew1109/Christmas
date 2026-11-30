import { useState } from 'react';
import { questions } from '../content/activities/quiz';

export default function Quiz() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  if (questions.length === 0) return null;
  if (i >= questions.length) return <p className="score">{score} / {questions.length}</p>;
  const q = questions[i];
  const pick = (n: number) => {
    if (picked !== null) return;
    setPicked(n);
    if (n === q.answerIndex) setScore((s) => s + 1);
  };
  return (
    <div className="list">
      <p className="question">{q.question}</p>
      {q.options.map((o, n) => (
        <button
          key={n}
          className={'btn' + (picked === null ? '' : n === q.answerIndex ? ' right' : n === picked ? ' bad' : '')}
          onClick={() => pick(n)}
        >
          {o}
        </button>
      ))}
      {picked !== null && (
        <button className="btn next" onClick={() => { setI(i + 1); setPicked(null); }}>&gt;</button>
      )}
    </div>
  );
}
