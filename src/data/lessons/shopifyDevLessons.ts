import { Lesson } from '../../types/curriculum';
import { SHOPIFY_DEV_PHASE_1_LESSONS } from './shopifyDevPhase1';
import { SHOPIFY_DEV_PHASE_2_LESSONS } from './shopifyDevPhase2';
import { SHOPIFY_DEV_PHASE_3_LESSONS } from './shopifyDevPhase3';
import { SHOPIFY_DEV_PHASE_4_LESSONS } from './shopifyDevPhase4';

// Shopify Developer track lessons, split by phase for maintainability.
export const SHOPIFY_DEV_LESSONS: Lesson[] = [
  ...SHOPIFY_DEV_PHASE_1_LESSONS,
  ...SHOPIFY_DEV_PHASE_2_LESSONS,
  ...SHOPIFY_DEV_PHASE_3_LESSONS,
  ...SHOPIFY_DEV_PHASE_4_LESSONS,
];
