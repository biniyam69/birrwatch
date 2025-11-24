import React, { useEffect, useState } from 'react';
import { RateCard } from '@/components/dashboard/RateCard';
import { EconomicIndicatorCard } from '@/components/dashboard/EconomicIndicatorCard';
import { HistoricalChart } from '@/components/dashboard/HistoricalChart';
import { StatCard } from '@/components/dashboard/StatCard';
import { TrendIndicator } from '@/components/dashboard/TrendIndicator';
import { LanguageToggle } from '@/components/LanguageToggle';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  Clock,
  TrendingDown,
  TrendingUp,
  DollarSign,
  Activity,
  Percent,
  Users,
  Wallet,
  ArrowLeftRight,
  BarChart3,
} from 'lucide-react';
import { getFXRates, getEconomicIndicators, getNextAuction, getHistoricalRates } from '@/api/fx';
import { useToast } from '@/hooks/useToast';
import { format } from 'date-fns';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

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
  const { t } = useLanguage();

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
          title: t.error,
          description: 'Failed to load dashboard data. Please try again.',
          variant: 'destructive'
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [toast, t]);

  // Calculate spread
  const spread = fxRates ? fxRates.parallel.rate - fxRates.official.rate : 0;
  const spreadPercent = fxRates ? ((spread / fxRates.official.rate) * 100) : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-foreground"></div>
          <p className="text-muted-foreground">{t.loading}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2 flex items-center gap-3">
                <BarChart3 className="h-8 w-8" />
                BirrWatch
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">{t.subtitle}</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                {t.last30Days}
              </Badge>
              <LanguageToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Exchange Rates Section */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <ArrowLeftRight className="h-5 w-5 text-muted-foreground" />
            <h2 className="text-2xl font-bold text-foreground">{t.exchangeRate}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {fxRates && (
              <>
                <RateCard
                  title={t.officialRate}
                  rate={fxRates.official.rate}
                  change={fxRates.official.change}
                  changePercent={fxRates.official.changePercent}
                  subtitle={t.currentRate}
                  tooltip={t.officialRateExplanation}
                />
                <RateCard
                  title={t.parallelRate}
                  rate={fxRates.parallel.rate}
                  subtitle={`${t.spread}: ${fxRates.parallel.premium.toFixed(1)}%`}
                  tooltip={t.parallelRateExplanation}
                />
                <StatCard
                  title={t.spread}
                  value={`${spread.toFixed(2)}`}
                  subtitle="ETB"
                  icon={Activity}
                  tooltip={t.spreadExplanation}
                  trend={<TrendIndicator value={spreadPercent} showIcon={false} />}
                />
                <StatCard
                  title={t.change24h}
                  value={`${Math.abs(fxRates.official.changePercent).toFixed(2)}%`}
                  subtitle={t.official}
                  icon={TrendingUp}
                  trend={<TrendIndicator value={fxRates.official.changePercent} showValue={false} />}
                />
              </>
            )}
          </div>
        </section>

        <Separator className="my-8" />

        {/* Economic Indicators Section */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Activity className="h-5 w-5 text-muted-foreground" />
            <h2 className="text-2xl font-bold text-foreground">{t.economicIndicators}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {indicators && (
              <>
                <EconomicIndicatorCard
                  title={t.inflation}
                  value={`${indicators.inflation.rate.toFixed(1)}%`}
                  subtitle={indicators.inflation.month}
                  icon={Percent}
                  tooltip={t.inflationExplanation}
                  trend={<TrendIndicator value={indicators.inflation.rate} />}
                />
                <EconomicIndicatorCard
                  title={t.gdpGrowth}
                  value="8.7%"
                  subtitle="FY 2023/24"
                  icon={TrendingUp}
                  tooltip={t.gdpGrowthExplanation}
                  trend={<TrendIndicator value={8.7} />}
                />
                <EconomicIndicatorCard
                  title={t.unemployment}
                  value="3.5%"
                  subtitle="2024 Est."
                  icon={Users}
                  tooltip={t.unemploymentExplanation}
                />
                <EconomicIndicatorCard
                  title={t.reserves}
                  value={`$${indicators.reserves.amount.toFixed(2)}B`}
                  subtitle={indicators.reserves.currency}
                  icon={Wallet}
                  tooltip={t.reservesExplanation}
                />
              </>
            )}
          </div>
        </section>

        <Separator className="my-8" />

        {/* Currency Auction Section */}
        {auction && (
          <section className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <Clock className="h-5 w-5 text-muted-foreground" />
              <h2 className="text-2xl font-bold text-foreground">{t.nextAuction}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard
                title={t.auctionDate}
                value={format(new Date(auction.date), 'MMM dd, yyyy')}
                icon={Clock}
                tooltip={t.auctionExplanation}
              />
              <StatCard
                title={t.expectedVolume}
                value={`$${(auction.amount / 1000000).toFixed(1)}M`}
                subtitle={auction.currency}
                icon={DollarSign}
              />
              <StatCard
                title="Currency Depreciation"
                value={`+${indicators?.depreciation.percent.toFixed(1)}%`}
                subtitle={`Since ${indicators?.depreciation.baseDate}`}
                icon={TrendingDown}
                trend={<TrendIndicator value={indicators?.depreciation.percent || 0} />}
              />
            </div>
          </section>
        )}

        <Separator className="my-8" />

        {/* Historical Chart Section */}
        {historicalData.length > 0 && (
          <section className="mb-8">
            <HistoricalChart
              data={historicalData}
              title={t.historicalRates}
              subtitle={t.last30Days}
              tooltip="Historical comparison of official NBE rates versus parallel market rates over the past 30 days. The solid line represents the official rate while the dashed line shows the parallel market rate."
            />
          </section>
        )}

        {/* Info Section */}
        <section className="mt-12 p-6 border border-border rounded-lg bg-muted/20">
          <div className="flex items-start gap-3">
            <Activity className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div>
              <h3 className="font-semibold text-foreground mb-2">About BirrWatch</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                BirrWatch provides real-time monitoring of the Ethiopian Birr exchange rates, tracking both official
                National Bank of Ethiopia (NBE) rates and parallel market rates. Our platform aggregates data from
                multiple sources to provide comprehensive foreign exchange insights, economic indicators, and market
                analysis for businesses, researchers, and individuals interested in Ethiopia's currency markets.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 backdrop-blur-sm py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            BirrWatch • Real-time Ethiopian FX monitoring • Data updated daily
          </p>
        </div>
      </footer>
    </div>
  );
}
