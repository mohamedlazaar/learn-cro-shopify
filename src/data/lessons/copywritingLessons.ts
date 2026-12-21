import { Lesson } from '../../types/curriculum';
import { COPYWRITING_PHASE_1_LESSONS } from './copywritingPhase1';
import { COPYWRITING_PHASE_2_LESSONS } from './copywritingPhase2';
import { COPYWRITING_PHASE_3_LESSONS } from './copywritingPhase3';
import { COPYWRITING_PHASE_4_LESSONS } from './copywritingPhase4';

// Conversion Copywriting Mastery track lessons, split by phase for maintainability.
export const COPYWRITING_LESSONS: Lesson[] = [
  ...COPYWRITING_PHASE_1_LESSONS,
  ...COPYWRITING_PHASE_2_LESSONS,
  ...COPYWRITING_PHASE_3_LESSONS,
  ...COPYWRITING_PHASE_4_LESSONS,
];
