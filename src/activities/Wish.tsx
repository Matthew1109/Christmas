import { useState } from 'react';
import { load, save } from '../storage';

export default function Wish() {
  const [text, setText] = useState(() => load('wish', ''));
  return (
    <textarea
      className="wish"
      value={text}
      onChange={(e) => { setText(e.target.value); save('wish', e.target.value); }}
      aria-label="wish"
    />
  );
}
