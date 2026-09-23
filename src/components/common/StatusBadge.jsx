import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, ShieldCheck } from 'lucide-react';

export const StatusBadge = ({ status, size = 'md', showIcon = true, customLabel = null }) => {
  const normalized = (status || '').toLowerCase();
  
  let bg = 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-600/10';
  let Icon = CheckCircle2;
  let label = customLabel || status || 'Good';

  if (normalized.includes('poor') || normalized.includes('critical') || normalized.includes('danger')) {
    bg = 'bg-rose-50 text-rose-700 border-rose-200 ring-rose-600/10';
    Icon = XCircle;
  } else if (normalized.includes('moderate') || normalized.includes('warning') || normalized.includes('fair')) {
    bg = 'bg-amber-50 text-amber-700 border-amber-200 ring-amber-600/10';
    Icon = AlertTriangle;
  } else {
    bg = 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-600/10';
    Icon = ShieldCheck;
  }

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-xs font-medium px-2.5 py-1 gap-1.5',
    lg: 'text-sm font-semibold px-3 py-1.5 gap-2'
  };

  const iconSizes = {
    sm: 12,
    md: 14,
    lg: 16
  };

  return (
    <span className={`inline-flex items-center rounded-full border ring-1 font-medium transition-all ${bg} ${sizeClasses[size] || sizeClasses.md}`}>
      {showIcon && <Icon size={iconSizes[size] || 14} className="shrink-0" />}
      <span>{label}</span>
    </span>
  );
};

export const FacilityTypeBadge = ({ type }) => {
  const typeMap = {
    'District Hospital': {
      bg: 'bg-purple-50 text-purple-800 border-purple-200',
      short: 'District Hospital'
    },
    'Sub District Hospital': {
      bg: 'bg-indigo-50 text-indigo-800 border-indigo-200',
      short: 'Sub District Hospital'
    },
    'Rural Hospital': {
      bg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      short: 'Rural Hospital'
    },
    'Primary Health Center': {
      bg: 'bg-sky-50 text-sky-800 border-sky-200',
      short: 'Primary Health Center'
    },
    'Primary Health Centre': {
      bg: 'bg-sky-50 text-sky-800 border-sky-200',
      short: 'Primary Health Center'
    }
  };

  const config = typeMap[type] || {
    bg: 'bg-slate-100 text-slate-700 border-slate-200',
    short: type || 'Public Facility'
  };

  return (
    <span className={`inline-flex items-center text-xs font-semibold px-2.5 py-0.5 rounded-md border ${config.bg}`}>
      {config.short}
    </span>
  );
};
