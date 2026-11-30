import { useState } from 'react';
import { mtrMapImage, stations } from '../content/activities/mtr';
import { asset } from '../util';

export default function MtrMap() {
  const [sel, setSel] = useState<string | null>(null);
  if (!mtrMapImage) return null;
  const st = stations.find((s) => s.id === sel);
  return (
    <div className="mtr">
      <div className="map">
        <img src={asset(mtrMapImage)} alt="" draggable={false} />
        {stations.map((s) => (
          <button
            key={s.id}
            className={'pin' + (s.id === sel ? ' sel' : '')}
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
            aria-label={s.name}
            onClick={() => setSel(s.id)}
          />
        ))}
      </div>
      {st && (
        <div className="photos">
          <h2>{st.name}</h2>
          {st.photos.map((p, i) => (
            <figure key={i}>
              <img src={asset(p.src)} alt={p.caption} />
              <figcaption>{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
