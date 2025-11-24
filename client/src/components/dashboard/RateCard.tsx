import { ArrowUpIcon, ArrowDownIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface RateCardProps {
  title: string;
  rate: number;
  currency?: string;
  change?: number;
  changePercent?: number;
  subtitle?: string;
  borderColor?: string;
  titleColor?: string;
}

export function RateCard({
  title,
  rate,
  currency = 'ETB',
  change,
  changePercent,
  subtitle,
  borderColor = 'border-gray-200',
  titleColor = 'text-gray-700'
}: RateCardProps) {
  const isNegative = change !== undefined && change > 0;
  const showChange = change !== undefined && changePercent !== undefined;

  return (
    <Card className={cn('shadow-lg hover:shadow-xl transition-shadow duration-300', borderColor, 'border-2')}>
      <CardHeader>
        <CardTitle className={cn('text-lg font-semibold', titleColor)}>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-gray-800">{rate.toFixed(2)}</span>
            <span className="text-lg text-gray-500">{currency}</span>
          </div>
          {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
          {showChange && (
            <div className={cn('flex items-center gap-1 text-sm font-medium', isNegative ? 'text-red-600' : 'text-green-600')}>
              {isNegative ? <ArrowDownIcon className="h-4 w-4" /> : <ArrowUpIcon className="h-4 w-4" />}
              <span>{isNegative ? '+' : '-'}{Math.abs(changePercent!).toFixed(2)}%</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}