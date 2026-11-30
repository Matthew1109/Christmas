import type { ActivityId } from '../activities/registry';

// Assign an activity to a date, e.g.  '2026-12-05': 'playlist',
// Dates not listed here only show "Letter of the day".
// Valid ids: playlist | quiz | emoji | guitar | wish | bucket | jigsaw | mtr | sounds
export const activityAssignments: Partial<Record<string, ActivityId>> = {
};
