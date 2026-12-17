export type { GuideArticle, GuideTable } from './guidesTypes';
import { GuideArticle } from './guidesTypes';
import { GUIDES_PART_1 } from './guidesPart1';
import { GUIDES_PART_2 } from './guidesPart2';
import { GUIDES_PART_3 } from './guidesPart3';

export const GUIDES_DATA: Record<string, GuideArticle> = {
  ...GUIDES_PART_1,
  ...GUIDES_PART_2,
  ...GUIDES_PART_3,
};
