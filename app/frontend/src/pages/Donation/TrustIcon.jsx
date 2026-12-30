import { FileCheck2, Lock, ShieldCheck } from 'lucide-react';

const ICON_MAP = {
  security: Lock,
  tax: FileCheck2,
  transparency: ShieldCheck,
};

export function TrustIcon({ id }) {
  const Icon = ICON_MAP[id] || ShieldCheck;
  return <Icon size={18} strokeWidth={2} aria-hidden="true" />;
}
