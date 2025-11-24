import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '../../lib/utils';

interface TrendIndicatorProps {
  value: number;
  showIcon?: boolean;
  showValue?: boolean;
  className?: string;
}

export const TrendIndicator: React.FC<TrendIndicatorProps> = ({
  value,
  showIcon = true,
  showValue = true,
  className = '',
}) => {
  const isPositive = value > 0;
  const isNeutral = value === 0;

  const getIcon = () => {
    if (isNeutral) return <Minus className="h-4 w-4" />;
    return isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />;
  };

  const getColorClass = () => {
    if (isNeutral) return 'text-muted-foreground';
    return isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400';
  };

  const formattedValue = isPositive ? `+${value.toFixed(2)}%` : `${value.toFixed(2)}%`;

  return (
    <div className={cn('inline-flex items-center gap-1', getColorClass(), className)}>
      {showIcon && getIcon()}
      {showValue && <span className="text-sm font-medium">{formattedValue}</span>}
    </div>
  );
};
