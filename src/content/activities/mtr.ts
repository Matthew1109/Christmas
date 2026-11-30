export type StationPhoto = { src: string; caption: string };
export type Station = {
  id: string;
  name: string;
  x: number; // % from left of the map image (0-100)
  y: number; // % from top of the map image (0-100)
  photos: StationPhoto[];
};
// Map image in public/media/images/mtr/, e.g. 'media/images/mtr/map.png'. Empty = nothing shown.
export const mtrMapImage = '';
export const stations: Station[] = [];
