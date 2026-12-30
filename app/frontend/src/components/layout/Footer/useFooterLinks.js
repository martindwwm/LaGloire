import { useTranslation } from "react-i18next";
import { FOOTER_LINKS, SECTION_IDS } from "../../../config/site";
import { MEMBERSHIP_TIERS } from "../../../utils/constants";

/** Builds the navigation and "participate" link lists for the footer. */
export function useFooterLinks({ year, onOpenMembership, onNavigate }) {
  const { t } = useTranslation();

  const handleNavClick = (sectionId) => (event) => {
    if (onNavigate) onNavigate(sectionId, event);
  };

  const handleMembershipLink = (tier) => (event) => {
    event.preventDefault();
    onOpenMembership(tier);
  };

  const membershipHref = `#${SECTION_IDS.membership}`;

  const navLinks = FOOTER_LINKS.map((link) => ({
    key: link.id,
    href: `#${link.id}`,
    label: t(link.i18nKey),
    onClick: handleNavClick(link.id),
  }));

  const participateLinks = [
    {
      key: "member",
      href: membershipHref,
      label: `${t("footer.membershipYear")} ${year}`,
      onClick: handleMembershipLink(MEMBERSHIP_TIERS.MEMBER),
    },
    {
      key: "volunteer",
      href: membershipHref,
      label: t("footer.volunteering"),
      onClick: handleMembershipLink(MEMBERSHIP_TIERS.VOLUNTEER),
    },
    {
      key: "donor",
      href: membershipHref,
      label: t("footer.donate"),
      onClick: handleMembershipLink(MEMBERSHIP_TIERS.DONOR),
    },
    {
      key: "contact",
      href: `#${SECTION_IDS.contact}`,
      label: t("nav.contact"),
      onClick: handleNavClick(SECTION_IDS.contact),
    },
  ];

  return { navLinks, participateLinks };
}
