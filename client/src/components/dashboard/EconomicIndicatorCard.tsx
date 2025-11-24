import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface EconomicIndicatorCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon?: LucideIcon;
  valueColor?: string;
}

export function EconomicIndicatorCard({
  title,
  value,
  subtitle,
  icon: Icon,
  valueColor = 'text-gray-800'
}: EconomicIndicatorCardProps) {
  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-700 flex items-center gap-2">
          {Icon && <Icon className="h-5 w-5" />}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className={cn('text-4xl font-bold', valueColor)}>{value}</div>
          {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
        </div>
      </CardContent>
    </Card>
  );
}