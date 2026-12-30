import { BookOpenText, HeartHandshake, Landmark, Megaphone } from 'lucide-react';

const ICON_MAP = {
  evangelisation: Megaphone,
  connaissances: BookOpenText,
  prieres: HeartHandshake,
  projets: Landmark,
};

export function MissionIcon({ iconId, size = 20 }) {
  const Icon = ICON_MAP[iconId] || Landmark;
  return <Icon size={size} strokeWidth={1.9} aria-hidden="true" />;
}
