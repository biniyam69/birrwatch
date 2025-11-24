import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { InfoTooltip } from './InfoTooltip';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';

interface HistoricalDataPoint {
  date: string;
  official: number;
  parallel: number;
}

interface HistoricalChartProps {
  data: HistoricalDataPoint[];
  title: string;
  subtitle?: string;
  tooltip?: string;
}

export function HistoricalChart({ data, title, subtitle, tooltip }: HistoricalChartProps) {
  const formattedData = data.map(point => ({
    ...point,
    displayDate: format(new Date(point.date), 'MM-dd')
  }));

  return (
    <Card className="shadow-lg border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
              {title}
              {tooltip && <InfoTooltip content={tooltip} />}
            </CardTitle>
            {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={formattedData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis
              dataKey="displayDate"
              className="text-muted-foreground"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              className="text-muted-foreground"
              style={{ fontSize: '12px' }}
              label={{ value: 'ETB', angle: -90, position: 'insideLeft', style: { fill: 'hsl(var(--muted-foreground))' } }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                padding: '12px',
                color: 'hsl(var(--foreground))',
              }}
              labelStyle={{ color: 'hsl(var(--foreground))' }}
              labelFormatter={(label) => `Date: ${label}`}
              formatter={(value: number) => [`${value.toFixed(2)} ETB`, '']}
            />
            <Legend
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="line"
            />
            <Line
              type="monotone"
              dataKey="official"
              stroke="hsl(var(--foreground))"
              strokeWidth={2}
              name="Official Rate (NBE)"
              dot={{ fill: 'hsl(var(--foreground))', r: 3 }}
              activeDot={{ r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="parallel"
              stroke="hsl(var(--muted-foreground))"
              strokeWidth={2}
              strokeDasharray="5 5"
              name="Parallel Market"
              dot={{ fill: 'hsl(var(--muted-foreground))', r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
