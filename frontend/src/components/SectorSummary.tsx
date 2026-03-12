import React, { useMemo } from 'react';
import type { PortfolioRecord } from '../types';

interface SectorSummaryProps {
  data: PortfolioRecord[];
}

interface SectorData {
  investment: number;
  presentValue: number;
  gainLoss: number;
}

export const SectorSummary: React.FC<SectorSummaryProps> = ({ data }) => {
  const summary = useMemo(() => {
    const defaultData = { investment: 0, presentValue: 0, gainLoss: 0 };
    return data.reduce((acc, curr) => {
      const sector = curr.sector;
      if (!acc[sector]) {
        acc[sector] = { ...defaultData };
      }
      
      acc[sector].investment += curr.investment;
      
      // If present value is null, fallback to investment (meaning no gain/loss fetched yet)
      const pv = curr.presentValue ?? curr.investment;
      acc[sector].presentValue += pv;
      acc[sector].gainLoss += (pv - curr.investment);
      
      return acc;
    }, {} as Record<string, SectorData>);
  }, [data]);

  const sectors = Object.keys(summary).sort();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
      {sectors.map((sector) => {
        const { investment, presentValue, gainLoss } = summary[sector];
        const gainLossPercent = investment > 0 ? (gainLoss / investment) * 100 : 0;
        const isPositive = gainLoss >= 0;

        return (
          <div key={sector} className="bg-white rounded-xl shadow p-5 border border-slate-100 hover:shadow-md transition-shadow">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
              {sector}
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-600 text-sm">Investment:</span>
                <span className="font-medium">₹{investment.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600 text-sm">Present Value:</span>
                <span className="font-medium">₹{presentValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-slate-100">
                <span className="text-slate-600 text-sm">Gain/Loss:</span>
                <span className={`font-bold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                  {isPositive ? '+' : ''}₹{gainLoss.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} 
                  <span className="text-xs ml-1">({isPositive ? '+' : ''}{gainLossPercent.toFixed(2)}%)</span>
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
