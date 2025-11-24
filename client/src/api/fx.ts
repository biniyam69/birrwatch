import api from './api';

// Description: Get current FX rates (official and parallel market)
// Endpoint: GET /api/fx/rates
// Request: {}
// Response: { 
//   official: { rate: number, change: number, changePercent: number, date: string },
//   parallel: { rate: number, premium: number, date: string }
// }
export const getFXRates = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        official: {
          rate: 155.50,
          change: 0.50,
          changePercent: 0.32,
          date: new Date().toISOString()
        },
        parallel: {
          rate: 182.50,
          premium: 17.4,
          date: new Date().toISOString()
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/fx/rates');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get economic indicators
// Endpoint: GET /api/fx/indicators
// Request: {}
// Response: { 
//   depreciation: { percent: number, baseRate: number, baseDate: string },
//   inflation: { rate: number, month: string },
//   reserves: { amount: number, currency: string }
// }
export const getEconomicIndicators = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        depreciation: {
          percent: 110.1,
          baseRate: 74,
          baseDate: '2024-07-01'
        },
        inflation: {
          rate: 11.7,
          month: 'Latest month'
        },
        reserves: {
          amount: 3.43,
          currency: 'USD'
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/fx/indicators');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get next auction information
// Endpoint: GET /api/fx/auction
// Request: {}
// Response: { 
//   date: string,
//   amount: number,
//   currency: string
// }
export const getNextAuction = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      const nextWeek = new Date();
      nextWeek.setDate(nextWeek.getDate() + 7);
      resolve({
        date: nextWeek.toISOString(),
        amount: 50000000,
        currency: 'USD'
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/fx/auction');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get historical FX rates for the last 30 days
// Endpoint: GET /api/fx/historical
// Request: { days: number }
// Response: { 
//   data: Array<{ date: string, official: number, parallel: number }>
// }
export const getHistoricalRates = (days: number = 30) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      const historicalData = [];
      const today = new Date();
      
      for (let i = days - 1; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        
        // Generate realistic mock data with slight variations
        const baseOfficial = 150 + (Math.random() * 10);
        const baseParallel = baseOfficial + 20 + (Math.random() * 15);
        
        historicalData.push({
          date: date.toISOString().split('T')[0],
          official: parseFloat(baseOfficial.toFixed(2)),
          parallel: parseFloat(baseParallel.toFixed(2))
        });
      }
      
      resolve({ data: historicalData });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/fx/historical', { params: { days } });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};