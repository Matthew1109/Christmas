import type { ComponentType } from 'react';
import Playlist from './Playlist';
import Quiz from './Quiz';
import EmojiQuiz from './EmojiQuiz';
import GuitarVideo from './GuitarVideo';
import Wish from './Wish';
import BucketList from './BucketList';
import Jigsaw from './Jigsaw';
import MtrMap from './MtrMap';
import Sounds from './Sounds';

export const activities = {
  playlist: { title: 'Songs that remind me of you playlist', Component: Playlist },
  quiz: { title: 'Mini relationship quiz', Component: Quiz },
  emoji: { title: 'Guess a memory or activity from emoji', Component: EmojiQuiz },
  guitar: { title: 'Guitar video', Component: GuitarVideo },
  wish: { title: 'Make a wish!', Component: Wish },
  bucket: { title: 'Our future travel bucket list', Component: BucketList },
  jigsaw: { title: 'Picture jigsaw puzzle', Component: Jigsaw },
  mtr: { title: 'Mtr map', Component: MtrMap },
  sounds: { title: 'Sounds of us', Component: Sounds },
} satisfies Record<string, { title: string; Component: ComponentType }>;

export type ActivityId = keyof typeof activities;
