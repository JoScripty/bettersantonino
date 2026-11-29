import * as yaml from 'js-yaml';
import officialsYaml from './officials.yaml?raw';

export interface Official {
  name: string;
  position: string;
  /** Path under public/, e.g. /images/officials/jane-doe.jpg */
  photo?: string;
}

const raw = yaml.load(officialsYaml) as {
  groups?: Record<string, Official[]>;
};

/** Officials by group id (see officials.yaml). */
export const officialGroups: Record<string, Official[]> = raw.groups ?? {};

/** Returns the officials of a group, or an empty list if it is unknown. */
export const getOfficials = (group: string): Official[] =>
  officialGroups[group.trim()] ?? [];
