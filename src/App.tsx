import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { useState, type FormEvent } from 'react';
import { passwords } from './content/passwords';
import { letters } from './content/letters';
import { activityAssignments } from './content/activityAssignments';
import { activities } from './activities/registry';
import { DATE_IDS, isValidId } from './util';
import { isUnlocked, setUnlocked } from './storage';

function Calendar() {
  const nav = useNavigate();
  const [, refresh] = useState(0);
  const [pending, setPending] = useState<string | null>(null);
  const [value, setValue] = useState('');
  const [wrong, setWrong] = useState(false);

  const open = (id: string) => {
    if (isUnlocked(id)) nav(`/day/${id}`);
    else {
      setPending(id);
      setValue('');
      setWrong(false);
    }
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const expected = (passwords[pending!] ?? '').trim().toLowerCase();
    if (expected !== '' && value.trim().toLowerCase() === expected) {
      setUnlocked(pending!);
      const id = pending!;
      setPending(null);
      refresh((n) => n + 1);
      nav(`/day/${id}`);
    } else {
      setWrong(true);
      setValue('');
    }
  };

  return (
    <main className="page calendar">
      <div className="grid">
        {DATE_IDS.map((id, i) => (
          <button key={id} className={'tile ' + (isUnlocked(id) ? 'open' : 'locked')} onClick={() => open(id)}>
            {i + 1}
          </button>
        ))}
      </div>
      {pending && (
        <div className="backdrop" onClick={() => setPending(null)}>
          <form className={'dialog' + (wrong ? ' wrong' : '')} onClick={(e) => e.stopPropagation()} onSubmit={submit}>
            <input
              autoFocus
              type="password"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              autoCapitalize="none"
              autoCorrect="off"
              aria-label="password"
            />
            <button type="submit" className="btn">OK</button>
          </form>
        </div>
      )}
    </main>
  );
}

function useDay() {
  const { id } = useParams();
  return isValidId(id) && isUnlocked(id) ? id : null;
}

function Menu() {
  const id = useDay();
  const nav = useNavigate();
  if (!id) return <Navigate to="/" replace />;
  const act = activityAssignments[id];
  return (
    <main className="page">
      <button className="back" onClick={() => nav('/')}>&lt; calendar</button>
      <div className="center">
        <button className="btn big" onClick={() => nav(`/day/${id}/letter`)}>Letter of the day</button>
        {act && <button className="btn big" onClick={() => nav(`/day/${id}/activity`)}>{activities[act].title}</button>}
      </div>
    </main>
  );
}

function Letter() {
  const id = useDay();
  const nav = useNavigate();
  if (!id) return <Navigate to="/" replace />;
  return (
    <main className="page">
      <button className="back" onClick={() => nav(`/day/${id}`)}>&lt; menu</button>
      <article className="letter">{letters[id] ?? ''}</article>
    </main>
  );
}

function Activity() {
  const id = useDay();
  const nav = useNavigate();
  if (!id) return <Navigate to="/" replace />;
  const act = activityAssignments[id];
  if (!act) return <Navigate to={`/day/${id}`} replace />;
  const { title, Component } = activities[act];
  return (
    <main className="page">
      <button className="back" onClick={() => nav(`/day/${id}`)}>&lt; menu</button>
      <h1>{title}</h1>
      <div className="activity"><Component /></div>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Calendar />} />
      <Route path="/day/:id" element={<Menu />} />
      <Route path="/day/:id/letter" element={<Letter />} />
      <Route path="/day/:id/activity" element={<Activity />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
