// Translation system for BirrWatch
// Supports English (en) and Amharic (am)

export type Language = 'en' | 'am';

export interface Translations {
  // Navigation
  dashboard: string;
  login: string;
  logout: string;
  register: string;

  // Dashboard
  title: string;
  subtitle: string;

  // Rate Cards
  officialRate: string;
  parallelRate: string;
  exchangeRate: string;
  currentRate: string;
  change24h: string;

  // Economic Indicators
  economicIndicators: string;
  inflation: string;
  gdpGrowth: string;
  unemployment: string;
  reserves: string;

  // Chart
  historicalRates: string;
  last30Days: string;
  official: string;
  parallel: string;
  date: string;
  rate: string;

  // Next Auction
  nextAuction: string;
  auctionDate: string;
  expectedVolume: string;

  // Explanations
  officialRateExplanation: string;
  parallelRateExplanation: string;
  inflationExplanation: string;
  gdpGrowthExplanation: string;
  unemploymentExplanation: string;
  reservesExplanation: string;
  auctionExplanation: string;
  spreadExplanation: string;

  // Stats
  spread: string;
  volatility: string;
  trend: string;

  // Common
  loading: string;
  error: string;
  noData: string;
  learnMore: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    // Navigation
    dashboard: 'Dashboard',
    login: 'Login',
    logout: 'Logout',
    register: 'Register',

    // Dashboard
    title: 'Ethiopian Birr Exchange Rate Monitor',
    subtitle: 'Real-time tracking of official and parallel market rates',

    // Rate Cards
    officialRate: 'Official NBE Rate',
    parallelRate: 'Parallel Market Rate',
    exchangeRate: 'Exchange Rate',
    currentRate: 'Current Rate',
    change24h: '24h Change',

    // Economic Indicators
    economicIndicators: 'Economic Indicators',
    inflation: 'Inflation Rate',
    gdpGrowth: 'GDP Growth',
    unemployment: 'Unemployment',
    reserves: 'Foreign Reserves',

    // Chart
    historicalRates: 'Historical Exchange Rates',
    last30Days: 'Last 30 Days',
    official: 'Official',
    parallel: 'Parallel',
    date: 'Date',
    rate: 'Rate',

    // Next Auction
    nextAuction: 'Next Currency Auction',
    auctionDate: 'Auction Date',
    expectedVolume: 'Expected Volume',

    // Explanations
    officialRateExplanation: 'The official exchange rate set by the National Bank of Ethiopia (NBE). This rate is used for official government transactions and regulated foreign exchange dealings.',
    parallelRateExplanation: 'The unofficial market exchange rate, also known as the black market rate. This rate is determined by supply and demand in informal currency exchange markets.',
    inflationExplanation: 'The rate at which the general level of prices for goods and services is rising, consequently eroding purchasing power. Measured year-over-year.',
    gdpGrowthExplanation: 'Gross Domestic Product (GDP) growth measures the annual percentage increase in the total value of goods and services produced in Ethiopia.',
    unemploymentExplanation: 'The percentage of the labor force that is jobless and actively seeking employment. Based on latest available data from national statistics.',
    reservesExplanation: 'Foreign exchange reserves held by the National Bank of Ethiopia. These reserves are used to back liabilities and influence monetary policy.',
    auctionExplanation: 'The NBE conducts regular foreign exchange auctions where authorized dealers can bid for foreign currency. These auctions help determine market rates.',
    spreadExplanation: 'The difference between the official and parallel market rates. A large spread indicates significant market distortion or foreign exchange shortages.',

    // Stats
    spread: 'Rate Spread',
    volatility: 'Volatility',
    trend: 'Trend',

    // Common
    loading: 'Loading...',
    error: 'Error loading data',
    noData: 'No data available',
    learnMore: 'Learn more',
  },

  am: {
    // Navigation
    dashboard: 'ዳሽቦርድ',
    login: 'ግባ',
    logout: 'ውጣ',
    register: 'ተመዝገብ',

    // Dashboard
    title: 'የኢትዮጵያ ብር ምንዛሪ ተመን ክትትል',
    subtitle: 'የኦፊሴላዊና የስውር ገበያ ተመን በቀጥታ ክትትል',

    // Rate Cards
    officialRate: 'ኦፊሴላዊ የኤን.ቢ.ኢ ተመን',
    parallelRate: 'የስውር ገበያ ተመን',
    exchangeRate: 'የምንዛሪ ተመን',
    currentRate: 'የአሁኑ ተመን',
    change24h: 'የ24 ሰዓት ለውጥ',

    // Economic Indicators
    economicIndicators: 'የኢኮኖሚ አመልካቾች',
    inflation: 'የዋጋ ግሽበት',
    gdpGrowth: 'የጂ.ዲ.ፒ እድገት',
    unemployment: 'የስራ አጥነት',
    reserves: 'የውጭ ምንዛሪ ክምችት',

    // Chart
    historicalRates: 'ያለፈው የምንዛሪ ተመን',
    last30Days: 'ባለፉት 30 ቀናት',
    official: 'ኦፊሴላዊ',
    parallel: 'ስውር ገበያ',
    date: 'ቀን',
    rate: 'ተመን',

    // Next Auction
    nextAuction: 'ቀጣይ የምንዛሪ ጨረታ',
    auctionDate: 'የጨረታ ቀን',
    expectedVolume: 'የሚጠበቀው መጠን',

    // Explanations
    officialRateExplanation: 'በኢትዮጵያ ብሔራዊ ባንክ (ኤን.ቢ.ኢ) የተወሰነ ኦፊሴላዊ የምንዛሪ ተመን። ይህ ተመን ለመንግስት ግብይቶች እና የተቆጣጠሩ የውጭ ምንዛሪ ልውውጦች ይውላል።',
    parallelRateExplanation: 'ያልተፈቀደ የገበያ ምንዛሪ ተመን፣ እንዲሁም የጥቁር ገበያ ተመን በመባልም ይታወቃል። ይህ ተመን በመደበኛ ያልሆኑ የምንዛሪ ልውውጥ ገበያዎች ውስጥ በአቅርቦትና ፍላጎት ይወሰናል።',
    inflationExplanation: 'የዋጋ ግሽበት የሸቀጦችና አገልግሎቶች አጠቃላይ ዋጋ የሚጨምርበት መጠን ሲሆን በዚህም የመግዛት አቅም ይቀንሳል። ዓመታዊ መለኪያ።',
    gdpGrowthExplanation: 'የጠቅላላ የሀገር ውስጥ ምርት (ጂ.ዲ.ፒ) እድገት በኢትዮጵያ የሚመረቱ ሸቀጦችና አገልግሎቶች ጠቅላላ ዋጋ ዓመታዊ መጨመር በመቶኛ ይለካል።',
    unemploymentExplanation: 'ከሰራተኛ ኃይል ውስጥ ስራ የሌለውና ንቁ በሆነ መልኩ ስራ የሚፈልግ በመቶኛ። ከመንግስት ስታትስቲክስ የቅርብ ጊዜ መረጃ።',
    reservesExplanation: 'በኢትዮጵያ ብሔራዊ ባንክ የሚያዙ የውጭ ምንዛሪ ክምችቶች። እነዚህ ክምችቶች ተጠያቂነቶችን ለመደገፍ እና የገንዘብ ፖሊሲን ለመጠቀም ያገለግላሉ።',
    auctionExplanation: 'ኤን.ቢ.ኢ ቋሚ የውጭ ምንዛሪ ጨረታዎችን ያካሂዳል በዚህም ፈቃድ የተሰጣቸው ነጋዴዎች ለውጭ ምንዛሪ ጨረታ ማቅረብ ይችላሉ። እነዚህ ጨረታዎች የገበያ ተመኖችን ለመወሰን ይረዳሉ።',
    spreadExplanation: 'በኦፊሴላዊና በስውር ገበያ ተመኖች መካከል ያለው ልዩነት። ትልቅ ልዩነት ከፍተኛ የገበያ መዛባት ወይም የውጭ ምንዛሪ እጥረት ያሳያል።',

    // Stats
    spread: 'የተመን ልዩነት',
    volatility: 'ተለዋዋጭነት',
    trend: 'አዝማሚያ',

    // Common
    loading: 'በመጫን ላይ...',
    error: 'መረጃ ሲጫን ስህተት ተፈጥሯል',
    noData: 'ምንም መረጃ የለም',
    learnMore: 'ተጨማሪ ያንብቡ',
  },
};
