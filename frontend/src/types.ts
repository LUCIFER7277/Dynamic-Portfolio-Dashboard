export interface PortfolioRecord {
  sector: string;
  no: number;
  particulars: string;
  purchasePrice: number;
  qty: number;
  exchange: string;
  googleSymbol: string;
  investment: number;
  portfolioPercent: string;
  cmp: number | null;
  presentValue: number | null;
  gainLoss: number | null;
  gainLossPercent: string | null;
  peRatio: string | null;
  latestEarnings: string | null;
}

export interface PortfolioResponse {
  success: boolean;
  data: PortfolioRecord[];
  totalInvestment: number;
}
