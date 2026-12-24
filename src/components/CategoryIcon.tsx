import {
  BookOpen,
  Bus,
  GraduationCap,
  HeartPulse,
  Home,
  Laptop,
  LucideIcon,
} from 'lucide-react';
import { BenefitCategory } from '../types/benefits';

export const CATEGORY_ICONS: Record<BenefitCategory, LucideIcon> = {
  tuition: GraduationCap,
  housing: Home,
  tech: Laptop,
  transit: Bus,
  health: HeartPulse,
  books: BookOpen,
};

export function CategoryIcon({
  category,
  className = 'h-4 w-4',
}: {
  category: BenefitCategory;
  className?: string;
}) {
  const Icon = CATEGORY_ICONS[category];
  return <Icon className={className} aria-hidden="true" />;
}
