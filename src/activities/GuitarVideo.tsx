import { guitarVideo } from '../content/activities/guitar';
import { asset } from '../util';

export default function GuitarVideo() {
  if (!guitarVideo) return null;
  return <video className="media" src={asset(guitarVideo)} controls playsInline />;
}
