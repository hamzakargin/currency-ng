export const RATES_DATE = '2024-06-03';

export const RATES: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.78,
  JPY: 156.1,
  TRY: 32.2,
};

export function convert(amount: number, from: string, to: string): number {
  return (amount / RATES[from]) * RATES[to];
}
