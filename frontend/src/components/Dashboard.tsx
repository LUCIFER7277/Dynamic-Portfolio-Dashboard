import React, { useEffect, useState, useCallback } from 'react';
import { fetchPortfolioData } from '../api/portfolioApi';
import type { PortfolioRecord } from '../types';
import { PortfolioTable } from './PortfolioTable';
import { SectorSummary } from './SectorSummary';
import { RefreshCw, TrendingUp } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const [data, setData] = useState<PortfolioRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const loadData = useCallback(async (isBackgroundRefresh = false) => {
    try {
      if (!isBackgroundRefresh) {
        setLoading(true);
      } else {
        setIsRefreshing(true);
      }
      
      const response = await fetchPortfolioData();
      if (response.success) {
        setData(response.data);
        setLastUpdated(new Date());
        setError(null);
      } else {
        throw new Error("API returned failure status");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred while fetching data.');
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    loadData();
  }, [loadData]);

  // Set up polling interval every 15 seconds
  useEffect(() => {
    const intervalId = setInterval(() => {
        loadData(true);
    }, 15000);

    return () => clearInterval(intervalId);
  }, [loadData]);


  if (loading && data.length === 0) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center">
            <RefreshCw className="w-10 h-10 text-blue-500 animate-spin mb-4" />
            <p className="text-slate-600 font-medium">Loading portfolio data...</p>
        </div>
      </div>
    );
  }

  const totalInvestment = data.reduce((sum, item) => sum + item.investment, 0);
  const totalPresentValue = data.reduce((sum, item) => sum + (item.presentValue ?? item.investment), 0);
  const totalGainLoss = totalPresentValue - totalInvestment;
  const totalGainLossPercent = totalInvestment > 0 ? (totalGainLoss / totalInvestment) * 100 : 0;
  const isTotalGainPositive = totalGainLoss >= 0;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-3 mb-1">
              <div className="p-2 bg-blue-600 rounded-lg text-white">
                <TrendingUp size={24} />
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dynamic Portfolio</h1>
            </div>
            <p className="text-slate-500">Real-time market insights and sector analysis</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
                <p className="text-xs text-slate-500 mb-1">Last Updated</p>
                <div className="flex items-center justify-end space-x-2">
                    <span className="font-medium text-sm">
                        {lastUpdated?.toLocaleTimeString()}
                    </span>
                    {isRefreshing && <RefreshCw className="w-3 h-3 text-blue-500 animate-spin" />}
                </div>
            </div>
            <button 
              onClick={() => loadData(true)}
              className="px-4 py-2 bg-white border border-slate-200 shadow-sm rounded-lg hover:bg-slate-50 transition-colors flex items-center space-x-2 text-sm font-medium"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </header>

        {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md shadow-sm">
                <div className="flex">
                    <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div className="ml-3">
                        <p className="text-sm text-red-700">
                            {error}. Showing latest available data.
                        </p>
                    </div>
                </div>
            </div>
        )}

        {/* Global Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow p-6 border border-slate-100 flex flex-col justify-center">
                <p className="text-slate-500 text-sm font-medium uppercase tracking-wider mb-1">Total Investment</p>
                <p className="text-3xl font-bold tracking-tight">₹{totalInvestment.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            </div>
            <div className="bg-white rounded-xl shadow p-6 border border-slate-100 flex flex-col justify-center">
                <p className="text-slate-500 text-sm font-medium uppercase tracking-wider mb-1">Total Present Value</p>
                <p className="text-3xl font-bold tracking-tight">₹{totalPresentValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            </div>
            <div className="bg-white rounded-xl shadow p-6 border border-slate-100 flex flex-col justify-center">
                <p className="text-slate-500 text-sm font-medium uppercase tracking-wider mb-1">Overall Gain/Loss</p>
                <div className="flex items-baseline space-x-2">
                    <p className={`text-3xl font-bold tracking-tight ${isTotalGainPositive ? 'text-green-600' : 'text-red-600'}`}>
                        {isTotalGainPositive ? '+' : ''}₹{totalGainLoss.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                    <span className={`text-sm font-semibold rounded-full px-2 py-0.5 ${isTotalGainPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {isTotalGainPositive ? '↑' : '↓'} {totalGainLossPercent.toFixed(2)}%
                    </span>
                </div>
            </div>
        </div>

        {/* Sector Summary Section */}
        <section>
          <div className="flex items-center space-x-2 mb-4">
              <h2 className="text-xl font-bold text-slate-800">Sector Analysis</h2>
              <div className="h-px bg-slate-200 flex-grow ml-4"></div>
          </div>
          <SectorSummary data={data} />
        </section>

        {/* Detailed Table Section */}
        <section>
          <div className="flex items-center space-x-2 mb-4">
              <h2 className="text-xl font-bold text-slate-800">Holdings Detail</h2>
              <div className="h-px bg-slate-200 flex-grow ml-4"></div>
          </div>
          <PortfolioTable data={data} />
        </section>

      </div>
    </div>
  );
};
