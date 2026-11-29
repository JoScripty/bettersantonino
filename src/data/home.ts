import * as yaml from 'js-yaml';
import * as LucideIcons from 'lucide-react';
import homeYaml from './home.yaml?raw';

type IconType = React.ComponentType<{ className?: string }>;

export interface HomeFact {
  label: string;
  value: string;
  note?: string;
}

export interface PopularLink {
  label: string;
  to: string;
  icon: IconType;
}

const raw = yaml.load(homeYaml) as {
  facts?: HomeFact[];
  popular?: { label: string; to: string; icon?: string }[];
};

export const homeFacts: HomeFact[] = (raw.facts ?? []).map(fact => ({
  ...fact,
  value: String(fact.value),
}));

export const popularLinks: PopularLink[] = (raw.popular ?? []).map(link => ({
  label: link.label,
  to: link.to,
  icon:
    (LucideIcons[link.icon as keyof typeof LucideIcons] as IconType) ??
    LucideIcons.ArrowRight,
}));
