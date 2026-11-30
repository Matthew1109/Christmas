import { useEffect, useState } from 'react';
import { jigsawGrid as N, jigsawImage } from '../content/activities/jigsaw';
import { asset } from '../util';

const solved = (o: number[]) => o.every((p, i) => p === i);
function shuffled(): number[] {
  const o = Array.from({ length: N * N }, (_, i) => i);
  do {
    for (let i = o.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [o[i], o[j]] = [o[j], o[i]];
    }
  } while (solved(o));
  return o;
}

// Tap one piece, then another, to swap them.
export default function Jigsaw() {
  const [order, setOrder] = useState<number[]>(shuffled);
  const [sel, setSel] = useState<number | null>(null);
  const [ratio, setRatio] = useState(1);
  const url = jigsawImage ? asset(jigsawImage) : '';
  useEffect(() => {
    if (!url) return;
    const im = new Image();
    im.onload = () => setRatio(im.naturalWidth / im.naturalHeight);
    im.src = url;
  }, [url]);
  if (!url) return null;
  const tap = (pos: number) => {
    if (solved(order)) return;
    if (sel === null) return setSel(pos);
    const o = [...order];
    [o[sel], o[pos]] = [o[pos], o[sel]];
    setOrder(o);
    setSel(null);
  };
  const done = solved(order);
  return (
    <div className="puzzle" style={{ aspectRatio: String(ratio), gridTemplateColumns: `repeat(${N}, 1fr)` }}>
      {order.map((piece, pos) => (
        <button
          key={pos}
          className={'piece' + (sel === pos ? ' sel' : '') + (done ? ' done' : '')}
          aria-label={`piece ${pos + 1}`}
          onClick={() => tap(pos)}
          style={{
            backgroundImage: `url(${url})`,
            backgroundSize: `${N * 100}% ${N * 100}%`,
            backgroundPosition: `${((piece % N) / (N - 1)) * 100}% ${(Math.floor(piece / N) / (N - 1)) * 100}%`,
          }}
        />
      ))}
    </div>
  );
}
