import { sounds } from '../content/activities/sounds';
import { asset } from '../util';

export default function Sounds() {
  return (
    <ul className="list">
      {sounds.map((s, i) => (
        <li key={i} className="sound">
          <span>{s.title}</span>
          <audio controls preload="none" src={asset(s.src)} />
        </li>
      ))}
    </ul>
  );
}
