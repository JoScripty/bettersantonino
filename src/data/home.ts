import * as yaml from 'js-yaml';
import { ArrowRight } from 'lucide-react';
import homeYaml from './home.yaml?raw';
import { getIcon, type IconType } from '../lib/icons';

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
  icon: getIcon(link.icon, ArrowRight),
}));
