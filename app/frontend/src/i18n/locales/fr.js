import { frCookies } from './fr/cookies';
import { frDonation } from './fr/donation';
import { frFormsAndFooter } from './fr/formsAndFooter';
import { frHeroAndNav } from './fr/heroAndNav';
import { frSections } from './fr/sections';

export const fr = {
  ...frHeroAndNav,
  ...frSections,
  ...frFormsAndFooter,
  ...frDonation,
  ...frCookies,
};
