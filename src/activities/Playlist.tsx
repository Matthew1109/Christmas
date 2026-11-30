import { songs } from '../content/activities/playlist';

export default function Playlist() {
  return (
    <ul className="list">
      {songs.map((s, i) => (
        <li key={i}>
          <a className="btn" href={s.url} target="_blank" rel="noreferrer">{s.title}</a>
        </li>
      ))}
    </ul>
  );
}
