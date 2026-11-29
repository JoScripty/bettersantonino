import { Card, CardContent } from '@bettergov/kapwa/card';
import { getOfficials, type Official } from '../../data/officials';

const initials = (name: string) =>
  name
    .replace(/^(Hon\.|Atty\.|Engr\.|Dr\.|EnP\.)\s+/i, '')
    .split(/\s+/)
    .filter(part => /^[A-Za-zÑñ]/.test(part) && !part.endsWith('.'))
    .slice(0, 2)
    .map(part => part[0])
    .join('')
    .toUpperCase();

function OfficialCard({ official }: { official: Official }) {
  return (
    <Card className="h-full overflow-hidden border-t-4 border-primary-500">
      {official.photo ? (
        <img
          src={official.photo}
          alt={official.name}
          loading="lazy"
          className="aspect-square w-full bg-gray-100 object-cover object-top"
        />
      ) : (
        <div
          className="flex aspect-square w-full items-center justify-center bg-primary-100 text-3xl font-semibold text-primary-600"
          aria-hidden="true"
        >
          {initials(official.name)}
        </div>
      )}
      <CardContent className="p-4">
        <p className="m-0 font-semibold leading-snug text-gray-900">
          {official.name}
        </p>
        <p className="m-0 mt-1 text-sm leading-snug text-gray-600">
          {official.position}
        </p>
      </CardContent>
    </Card>
  );
}

/**
 * Photo cards for a group of officials from src/data/officials.yaml.
 * Used in Markdown pages through a fenced block: ```officials <group>```.
 */
export default function OfficialsGrid({ group }: { group: string }) {
  const officials = getOfficials(group);
  if (!officials.length) return null;
  return (
    <ul className="not-prose my-6 grid list-none grid-cols-2 gap-4 p-0 md:grid-cols-3 lg:grid-cols-4">
      {officials.map(official => (
        <li key={official.name} className="m-0 p-0">
          <OfficialCard official={official} />
        </li>
      ))}
    </ul>
  );
}
