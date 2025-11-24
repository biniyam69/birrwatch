import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';

interface HistoricalDataPoint {
  date: string;
  official: number;
  parallel: number;
}

interface HistoricalChartProps {
  data: HistoricalDataPoint[];
}

export function HistoricalChart({ data }: HistoricalChartProps) {
  const formattedData = data.map(point => ({
    ...point,
    displayDate: format(new Date(point.date), 'MM-dd')
  }));

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-gray-700">
          Official vs Parallel Market (Last 30 days)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={formattedData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="displayDate" 
              stroke="#6b7280"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#6b7280"
              style={{ fontSize: '12px' }}
              label={{ value: 'ETB', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                padding: '12px'
              }}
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
              stroke="#facc15" 
              strokeWidth={2}
              name="Official Rate (NBE)"
              dot={{ fill: '#facc15', r: 3 }}
              activeDot={{ r: 5 }}
            />
            <Line 
              type="monotone" 
              dataKey="parallel" 
              stroke="#dc2626" 
              strokeWidth={2}
              name="Parallel Market"
              dot={{ fill: '#dc2626', r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}