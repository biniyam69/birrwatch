import { useEffect, useState } from 'react';
import { RateCard } from '@/components/dashboard/RateCard';
import { EconomicIndicatorCard } from '@/components/dashboard/EconomicIndicatorCard';
import { HistoricalChart } from '@/components/dashboard/HistoricalChart';
import { Clock, TrendingDown, DollarSign } from 'lucide-react';
import { getFXRates, getEconomicIndicators, getNextAuction, getHistoricalRates } from '@/api/fx';
import { useToast } from '@/hooks/useToast';
import { format } from 'date-fns';

interface FXRates {
  official: {
    rate: number;
    change: number;
    changePercent: number;
    date: string;
  };
  parallel: {
    rate: number;
    premium: number;
    date: string;
  };
}

interface EconomicIndicators {
  depreciation: {
    percent: number;
    baseRate: number;
    baseDate: string;
  };
  inflation: {
    rate: number;
    month: string;
  };
  reserves: {
    amount: number;
    currency: string;
  };
}

interface AuctionInfo {
  date: string;
  amount: number;
  currency: string;
}

interface HistoricalData {
  date: string;
  official: number;
  parallel: number;
}

export function Dashboard() {
  const [fxRates, setFxRates] = useState<FXRates | null>(null);
  const [indicators, setIndicators] = useState<EconomicIndicators | null>(null);
  const [auction, setAuction] = useState<AuctionInfo | null>(null);
  const [historicalData, setHistoricalData] = useState<HistoricalData[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Fetching dashboard data...');
        setLoading(true);

        const [ratesData, indicatorsData, auctionData, historicalResponse] = await Promise.all([
          getFXRates(),
          getEconomicIndicators(),
          getNextAuction(),
          getHistoricalRates(30)
        ]);

        setFxRates(ratesData as FXRates);
        setIndicators(indicatorsData as EconomicIndicators);
        setAuction(auctionData as AuctionInfo);
        setHistoricalData((historicalResponse as { data: HistoricalData[] }).data);

        console.log('Dashboard data loaded successfully');
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        toast({
          title: 'Error',
          description: 'Failed to load dashboard data. Please try again.',
          variant: 'destructive'
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [toast]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-600 via-yellow-500 to-red-600 text-white py-8 shadow-lg">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">🇪🇹 Birr Watch 🇪🇹</h1>
          <p className="text-lg md:text-xl opacity-90">Real-time Ethiopian FX Dashboard • Updated daily</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Rate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {fxRates && (
            <>
              <RateCard
                title="Official Rate (NBE)"
                rate={fxRates.official.rate}
                change={fxRates.official.change}
                changePercent={fxRates.official.changePercent}
                subtitle="per 1 USD"
                borderColor="border-yellow-400"
                titleColor="text-yellow-700"
              />
              <RateCard
                title="Parallel Market"
                rate={fxRates.parallel.rate}
                subtitle={`Premium: ${fxRates.parallel.premium.toFixed(1)}%`}
                borderColor="border-red-500"
                titleColor="text-red-700"
              />
            </>
          )}

          {indicators && (
            <>
              <EconomicIndicatorCard
                title="Depreciation since July 2024"
                value={`+${indicators.depreciation.percent.toFixed(1)}%`}
                subtitle={`From ${indicators.depreciation.baseRate} ETB baseline`}
                icon={TrendingDown}
                valueColor="text-red-600"
              />
              <EconomicIndicatorCard
                title="Inflation Rate"
                value={`${indicators.inflation.rate.toFixed(1)}%`}
                subtitle={indicators.inflation.month}
                valueColor="text-orange-600"
              />
              <EconomicIndicatorCard
                title="FX Reserves"
                value={`$${indicators.reserves.amount.toFixed(2)}B`}
                subtitle={indicators.reserves.currency}
                icon={DollarSign}
                valueColor="text-blue-600"
              />
            </>
          )}

          {auction && (
            <EconomicIndicatorCard
              title="Next Auction"
              value={format(new Date(auction.date), 'MMM dd, yyyy')}
              subtitle={`${auction.currency} ${(auction.amount / 1000000).toFixed(1)}M`}
              icon={Clock}
              valueColor="text-gray-800"
            />
          )}
        </div>

        {/* Historical Chart */}
        {historicalData.length > 0 && (
          <div className="mb-8">
            <HistoricalChart data={historicalData} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600">
            Built with ❤️ for Ethiopia • Data: NBE + Black Market Sites • 
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 underline ml-1"
            >
              GitHub
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}