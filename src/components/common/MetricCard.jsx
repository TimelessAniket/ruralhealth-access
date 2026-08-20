import React from 'react';

export const MetricCard = ({ title, value, unit = '', subtitle, icon: Icon, trend, trendLabel, colorScheme = 'teal' }) => {
  const colorMap = {
    teal: {
      iconBg: 'bg-teal-50 text-teal-700 border-teal-100',
      valueColor: 'text-teal-900',
      hoverBorder: 'hover:border-teal-300'
    },
    emerald: {
      iconBg: 'bg-emerald-50 text-emerald-700 border-emerald-100',
      valueColor: 'text-emerald-900',
      hoverBorder: 'hover:border-emerald-300'
    },
    sky: {
      iconBg: 'bg-sky-50 text-sky-700 border-sky-100',
      valueColor: 'text-sky-900',
      hoverBorder: 'hover:border-sky-300'
    },
    amber: {
      iconBg: 'bg-amber-50 text-amber-700 border-amber-100',
      valueColor: 'text-amber-900',
      hoverBorder: 'hover:border-amber-300'
    }
  };

  const scheme = colorMap[colorScheme] || colorMap.teal;

  return (
    <div className={`bg-white rounded-xl border border-slate-200/80 p-5 shadow-card transition-all duration-200 ${scheme.hoverBorder} hover:shadow-card-hover group`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</p>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className={`text-2xl sm:text-3xl font-bold tracking-tight ${scheme.valueColor}`}>
              {value}
            </span>
            {unit && <span className="text-sm font-medium text-slate-500">{unit}</span>}
          </div>
        </div>
        {Icon && (
          <div className={`p-2.5 rounded-xl border ${scheme.iconBg} shadow-sm group-hover:scale-105 transition-transform`}>
            <Icon size={22} strokeWidth={2} />
          </div>
        )}
      </div>

      {(subtitle || trend) && (
        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>{subtitle}</span>
          {trend && (
            <span className="font-semibold text-emerald-600 inline-flex items-center gap-0.5">
              {trend} {trendLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
