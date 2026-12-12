import React from 'react';
import {
  BriefcaseBusiness,
  Building2,
  CarFront,
  CircleDollarSign,
  Construction,
  Gem,
  GraduationCap,
  House,
  Layers3,
  Store,
  UserRound,
  type LucideIcon,
} from 'lucide-react';
import type { LoanIconName } from '@/types';

interface LoanIconProps {
  name: LoanIconName;
  className?: string;
}

const iconMap: Record<LoanIconName, LucideIcon> = {
  UserRound,
  House,
  BriefcaseBusiness,
  Building2,
  CarFront,
  GraduationCap,
  Store,
  Gem,
  Construction,
  Layers3,
  CircleDollarSign,
};

export const LoanIcon: React.FC<LoanIconProps> = ({
  name,
  className = 'w-6 h-6',
}) => {
  const Icon = iconMap[name] ?? CircleDollarSign;
  return <Icon className={className} strokeWidth={1.8} aria-hidden="true" />;
};
