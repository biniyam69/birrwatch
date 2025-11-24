import React from 'react';
import { Banknote, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { InfoTooltip } from './InfoTooltip';
import { TrendIndicator } from './TrendIndicator';
import { cn } from '@/lib/utils';

interface RateCardProps {
  title: string;
  rate: number;
  currency?: string;
  change?: number;
  changePercent?: number;
  subtitle?: string;
  tooltip?: string;
  className?: string;
}

export function RateCard({
  title,
  rate,
  currency = 'ETB',
  change,
  changePercent,
  subtitle,
  tooltip,
  className = '',
}: RateCardProps) {
  const showChange = change !== undefined && changePercent !== undefined;

  return (
    <Card className={cn('border-border hover:shadow-lg transition-all duration-300 hover:scale-[1.02]', className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          {title}
          {tooltip && <InfoTooltip content={tooltip} />}
        </CardTitle>
        <div className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center">
          <Banknote className="h-4 w-4 text-muted-foreground" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-foreground tracking-tight">{rate.toFixed(2)}</span>
            <span className="text-lg text-muted-foreground font-medium">{currency}</span>
          </div>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
          {showChange && (
            <div className="flex items-center gap-2 pt-1">
              <TrendIndicator value={changePercent!} />
              <span className="text-xs text-muted-foreground">24h</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
