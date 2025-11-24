import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { InfoTooltip } from './InfoTooltip';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface EconomicIndicatorCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon?: LucideIcon;
  tooltip?: string;
  trend?: React.ReactNode;
  className?: string;
}

export function EconomicIndicatorCard({
  title,
  value,
  subtitle,
  icon: Icon,
  tooltip,
  trend,
  className = '',
}: EconomicIndicatorCardProps) {
  return (
    <Card className={cn('border-border hover:shadow-lg transition-shadow duration-300', className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          {title}
          {tooltip && <InfoTooltip content={tooltip} />}
        </CardTitle>
        {Icon && (
          <div className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center">
            <Icon className="h-4 w-4 text-muted-foreground" />
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-bold text-foreground">{value}</div>
            {trend && <div className="ml-2">{trend}</div>}
          </div>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
        </div>
      </CardContent>
    </Card>
  );
}
