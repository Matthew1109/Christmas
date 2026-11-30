import { useState } from 'react';
import { destinations } from '../content/activities/bucket';
import { load, save } from '../storage';

export default function BucketList() {
  const [done, setDone] = useState<Record<string, boolean>>(() => load('bucket', {}));
  const toggle = (id: string) => {
    const next = { ...done, [id]: !done[id] };
    setDone(next);
    save('bucket', next);
  };
  return (
    <ul className="list">
      {destinations.map((d) => (
        <li key={d.id}>
          <button className={'btn check' + (done[d.id] ? ' right' : '')} onClick={() => toggle(d.id)}>
            <span>{done[d.id] ? '✓' : '○'}</span> {d.name}
          </button>
        </li>
      ))}
    </ul>
  );
}
