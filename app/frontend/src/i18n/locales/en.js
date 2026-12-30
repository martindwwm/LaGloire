import { enCookies } from './en/cookies';
import { enDonation } from './en/donation';
import { enFormsAndFooter } from './en/formsAndFooter';
import { enHeroAndNav } from './en/heroAndNav';
import { enSections } from './en/sections';

export const en = {
  ...enHeroAndNav,
  ...enSections,
  ...enFormsAndFooter,
  ...enDonation,
  ...enCookies,
};
