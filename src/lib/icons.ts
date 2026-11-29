/**
 * Lucide icons that content can name by string (the `icon:` fields in the
 * YAML files and src/data/navigation.ts).
 *
 * Importing only these keeps the rest of lucide-react out of the bundle,
 * which matters on phones. To use a new icon in content, add it here.
 */
import {
  Accessibility,
  Ambulance,
  ArrowRight,
  Briefcase,
  Building2,
  ClipboardList,
  Cross,
  Droplets,
  FileSpreadsheet,
  FileText,
  Flame,
  Gavel,
  GraduationCap,
  HandHeart,
  HardHat,
  Headset,
  Heart,
  HeartPulse,
  Home,
  House,
  Landmark,
  LayoutGrid,
  LifeBuoy,
  Map,
  MapPinned,
  Megaphone,
  MessageSquareWarning,
  MessagesSquare,
  Mountain,
  Phone,
  ScrollText,
  Shield,
  Siren,
  Sparkles,
  Sprout,
  Stethoscope,
  Store,
  Target,
  Trash2,
  TreePine,
  Users,
  Wheat,
  Wrench,
} from 'lucide-react';

export type IconType = React.ComponentType<{ className?: string }>;

export const icons: Partial<Record<string, IconType>> = {
  Accessibility,
  Ambulance,
  ArrowRight,
  Briefcase,
  Building2,
  ClipboardList,
  Cross,
  Droplets,
  FileSpreadsheet,
  FileText,
  Flame,
  Gavel,
  GraduationCap,
  HandHeart,
  HardHat,
  Headset,
  Heart,
  HeartPulse,
  Home,
  House,
  Landmark,
  LayoutGrid,
  LifeBuoy,
  Map,
  MapPinned,
  Megaphone,
  MessageSquareWarning,
  MessagesSquare,
  Mountain,
  Phone,
  ScrollText,
  Shield,
  Siren,
  Sparkles,
  Sprout,
  Stethoscope,
  Store,
  Target,
  Trash2,
  TreePine,
  Users,
  Wheat,
  Wrench,
};

/** The icon with this Lucide name, or `fallback` when it isn't registered. */
export function getIcon(name: string | undefined): IconType | undefined;
export function getIcon(name: string | undefined, fallback: IconType): IconType;
export function getIcon(name: string | undefined, fallback?: IconType) {
  const icon = name ? icons[name] : undefined;
  if (!icon && name && import.meta.env.DEV) {
    console.warn(`Icon "${name}" is not registered in src/lib/icons.ts`);
  }
  return icon ?? fallback;
}
