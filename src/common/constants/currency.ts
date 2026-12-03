export const CURRENCY = {
    VND: 'VND',
    USD: 'USD',
} as const;

export type CurrencyCode = keyof typeof CURRENCY;

export const DEFAULT_CURRENCY: CurrencyCode = CURRENCY.VND;

export const CURRENCY_SYMBOL: Record<CurrencyCode, string> = {
    VND: 'đ',
    USD: '$',
};

export function isCurrencyCode(value: unknown): value is CurrencyCode {
    return typeof value === 'string' && value in CURRENCY;
}
